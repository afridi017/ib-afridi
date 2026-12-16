/** Capability checks used to decide whether to mount the 3D scene. */
let cached: boolean | null = null;

export function supportsWebGL(): boolean {
  if (cached !== null) return cached;
  try {
    const canvas = document.createElement("canvas");
    const gl = canvas.getContext("webgl2") ?? canvas.getContext("webgl");
    cached = gl !== null;
    // Release the probe context immediately.
    (gl as WebGLRenderingContext | null)?.getExtension("WEBGL_lose_context")?.loseContext();
  } catch {
    cached = false;
  }
  return cached;
}

/** Heuristic for modest devices: they get a lighter mesh and a lower pixel ratio. */
export function isLowPowerDevice(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number };
  const smallScreen = window.matchMedia("(max-width: 767px)").matches;
  const fewCores = (nav.hardwareConcurrency ?? 8) <= 4;
  const lowMemory = (nav.deviceMemory ?? 8) <= 2;
  return smallScreen || fewCores || lowMemory;
}

/** Very weak devices skip WebGL entirely and keep the CSS orb. */
export function shouldSkipWebGL(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (nav.deviceMemory ?? 8) < 1 || nav.connection?.saveData === true;
}
