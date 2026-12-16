/**
 * GLSL for the liquid orb. Kept dependency-free: one shared vertex shader with
 * simplex-noise displacement (analytic normals via finite differences) and two
 * lightweight fragment shaders (glass shell, glowing core).
 */

const simplexNoise = /* glsl */ `
vec3 mod289(vec3 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 mod289(vec4 x){ return x - floor(x * (1.0 / 289.0)) * 289.0; }
vec4 permute(vec4 x){ return mod289(((x * 34.0) + 1.0) * x); }
vec4 taylorInvSqrt(vec4 r){ return 1.79284291400159 - 0.85373472095314 * r; }

float snoise(vec3 v){
  const vec2 C = vec2(1.0 / 6.0, 1.0 / 3.0);
  const vec4 D = vec4(0.0, 0.5, 1.0, 2.0);
  vec3 i  = floor(v + dot(v, C.yyy));
  vec3 x0 = v - i + dot(i, C.xxx);
  vec3 g = step(x0.yzx, x0.xyz);
  vec3 l = 1.0 - g;
  vec3 i1 = min(g.xyz, l.zxy);
  vec3 i2 = max(g.xyz, l.zxy);
  vec3 x1 = x0 - i1 + C.xxx;
  vec3 x2 = x0 - i2 + C.yyy;
  vec3 x3 = x0 - D.yyy;
  i = mod289(i);
  vec4 p = permute(permute(permute(
            i.z + vec4(0.0, i1.z, i2.z, 1.0))
          + i.y + vec4(0.0, i1.y, i2.y, 1.0))
          + i.x + vec4(0.0, i1.x, i2.x, 1.0));
  float n_ = 0.142857142857;
  vec3 ns = n_ * D.wyz - D.xzx;
  vec4 j = p - 49.0 * floor(p * ns.z * ns.z);
  vec4 x_ = floor(j * ns.z);
  vec4 y_ = floor(j - 7.0 * x_);
  vec4 x = x_ * ns.x + ns.yyyy;
  vec4 y = y_ * ns.x + ns.yyyy;
  vec4 h = 1.0 - abs(x) - abs(y);
  vec4 b0 = vec4(x.xy, y.xy);
  vec4 b1 = vec4(x.zw, y.zw);
  vec4 s0 = floor(b0) * 2.0 + 1.0;
  vec4 s1 = floor(b1) * 2.0 + 1.0;
  vec4 sh = -step(h, vec4(0.0));
  vec4 a0 = b0.xzyw + s0.xzyw * sh.xxyy;
  vec4 a1 = b1.xzyw + s1.xzyw * sh.zzww;
  vec3 p0 = vec3(a0.xy, h.x);
  vec3 p1 = vec3(a0.zw, h.y);
  vec3 p2 = vec3(a1.xy, h.z);
  vec3 p3 = vec3(a1.zw, h.w);
  vec4 norm = taylorInvSqrt(vec4(dot(p0, p0), dot(p1, p1), dot(p2, p2), dot(p3, p3)));
  p0 *= norm.x; p1 *= norm.y; p2 *= norm.z; p3 *= norm.w;
  vec4 m = max(0.6 - vec4(dot(x0, x0), dot(x1, x1), dot(x2, x2), dot(x3, x3)), 0.0);
  m = m * m;
  return 42.0 * dot(m * m, vec4(dot(p0, x0), dot(p1, x1), dot(p2, x2), dot(p3, x3)));
}
`;

export const vertexShader = /* glsl */ `
uniform float uTime;
uniform float uAmp;
uniform float uFreq;
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vObj;
varying float vDisp;
${simplexNoise}

float field(vec3 p){
  float t = uTime;
  return snoise(p * uFreq + vec3(0.0, t * 0.18, t * 0.12)) * 0.65
       + snoise(p * uFreq * 2.1 - vec3(t * 0.15, 0.0, t * 0.1)) * 0.22;
}

void main(){
  vec3 n = normalize(normal);
  vec3 pos = position;
  vec3 nrm = n;
  float d = 0.0;

  // uAmp == 0 means a rigid mesh (the ring): keep geometry normals.
  if (uAmp > 0.0001) {
    vec3 t = normalize(cross(n, vec3(0.01, 1.0, 0.02)));
    vec3 b = normalize(cross(n, t));
    float e = 0.03;
    d = field(position);
    pos = position + n * d * uAmp;
    vec3 p1 = normalize(position + t * e);
    vec3 p2 = normalize(position + b * e);
    vec3 q1 = p1 + p1 * field(p1) * uAmp;
    vec3 q2 = p2 + p2 * field(p2) * uAmp;
    nrm = normalize(cross(q1 - pos, q2 - pos));
  }

  vDisp = d;
  vObj = position;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWorld = wp.xyz;
  vNormal = normalize(mat3(modelMatrix) * nrm);
  gl_Position = projectionMatrix * viewMatrix * wp;
}
`;

export const shellFragmentShader = /* glsl */ `
uniform float uTime;
uniform float uDark;
uniform vec3 uLight;
uniform float uOpacity;
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vObj;
varying float vDisp;

vec3 palette(float t){
  return 0.5 + 0.5 * cos(6.28318 * (t + vec3(0.0, 0.33, 0.67)));
}

// Procedural studio lighting: soft boxes, a horizon band and coloured rim lights.
vec3 studio(vec3 r){
  vec3 top = mix(vec3(0.50, 0.63, 0.88), vec3(0.04, 0.07, 0.17), uDark);
  vec3 bottom = mix(vec3(0.62, 0.55, 0.86), vec3(0.11, 0.06, 0.24), uDark);
  vec3 env = mix(bottom, top, smoothstep(-0.8, 0.9, r.y));
  vec3 L = normalize(uLight);
  env += vec3(1.0) * pow(max(dot(r, L), 0.0), 18.0) * 1.6;
  float q = (r.y - 0.22) * 5.5; // squared manually: pow() with a negative base is undefined in GLSL
  float band = exp(-q * q) * smoothstep(-0.3, 0.6, r.x);
  env += vec3(0.8, 0.95, 1.0) * band * 0.55;
  env += vec3(0.25, 0.85, 1.0) * pow(max(dot(r, normalize(vec3(0.9, -0.1, 0.4))), 0.0), 6.0) * 0.9;
  env += vec3(0.65, 0.45, 1.0) * pow(max(dot(r, normalize(vec3(-0.9, -0.4, 0.3))), 0.0), 5.0) * 0.9;
  env += vec3(1.0, 0.4, 0.85) * pow(max(dot(r, normalize(vec3(0.1, -0.9, 0.4))), 0.0), 8.0) * 0.35;
  return env;
}

void main(){
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = pow(1.0 - ndv, 2.6);

  vec3 env = studio(reflect(-V, N));
  vec3 bodyCol = mix(vec3(0.55, 0.78, 1.0), vec3(0.10, 0.18, 0.45), uDark);

  // Thin-film style iridescence, nudged toward cyan / violet.
  vec3 iri = palette(ndv * 1.1 + vDisp * 0.8 + uTime * 0.03);
  iri = mix(iri, vec3(0.45, 0.85, 1.0) * 0.6 + iri * 0.4, 0.35);

  vec3 col = mix(bodyCol, env, clamp(fres * 0.85 + 0.12, 0.0, 1.0));
  col += iri * pow(1.0 - ndv, 2.0) * 0.55;
  col = mix(col, vec3(0.25, 0.2, 0.7), fres * 0.4 * (1.0 - uDark)); // defines the edge on light backgrounds

  vec3 H = normalize(normalize(uLight) + V);
  float spec = pow(max(dot(N, H), 0.0), 120.0);
  col += vec3(1.0) * spec * 1.4;

  float alpha = 0.2 + (1.0 - uDark) * 0.14 + fres * 0.78 + spec * 0.9;
  gl_FragColor = vec4(col, clamp(alpha, 0.0, 0.97) * uOpacity);
}
`;

export const coreFragmentShader = /* glsl */ `
varying vec3 vNormal;
varying vec3 vWorld;
varying vec3 vObj;
varying float vDisp;

void main(){
  vec3 N = normalize(vNormal);
  vec3 V = normalize(cameraPosition - vWorld);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float g = vObj.y * 0.5 + 0.5 + vDisp * 0.8;
  vec3 cyan = vec3(0.25, 0.90, 1.0);
  vec3 violet = vec3(0.60, 0.45, 1.0);
  vec3 magenta = vec3(1.0, 0.35, 0.8);
  vec3 col = mix(cyan, violet, smoothstep(0.1, 0.7, g));
  col = mix(col, magenta, smoothstep(0.7, 1.1, g) * 0.6);
  col *= 0.6 + 0.8 * pow(ndv, 1.5);
  col += vec3(1.0) * pow(ndv, 6.0) * 0.25;
  gl_FragColor = vec4(col, 1.0);
}
`;
