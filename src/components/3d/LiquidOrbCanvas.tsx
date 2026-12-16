import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import * as THREE from "three";
import { coreFragmentShader, shellFragmentShader, vertexShader } from "./shaders";

interface SceneProps {
  dark: boolean;
  lowPower: boolean;
  reducedMotion: boolean;
  pointer: React.RefObject<{ x: number; y: number }>;
}

const NODE_COLORS = ["#73e5ff", "#9a86ff", "#ff7ad9"];

/** Liquid glass shell + glowing core + orbit ring with three small network nodes. */
function Scene({ dark, lowPower, reducedMotion, pointer }: SceneProps) {
  const invalidate = useThree((s) => s.invalidate);
  const root = useRef<THREE.Group>(null);
  const ringGroup = useRef<THREE.Group>(null);
  const spin = useRef<THREE.Group>(null);
  const smooth = useRef({ x: 0, y: 0 });

  const materials = useMemo(() => {
    const shared = {
      uTime: { value: 0 },
      uDark: { value: 0 },
      uLight: { value: new THREE.Vector3(-0.6, 0.8, 0.7) },
      uOpacity: { value: 1 },
    };
    const make = (fragmentShader: string, amp: number, freq: number, transparent: boolean) =>
      new THREE.ShaderMaterial({
        vertexShader,
        fragmentShader,
        transparent,
        depthWrite: !transparent,
        uniforms: { ...shared, uAmp: { value: amp }, uFreq: { value: freq } },
      });
    return {
      shared,
      shell: make(shellFragmentShader, 0.2, 1.05, true),
      core: make(coreFragmentShader, 0.22, 1.6, false),
      ring: make(shellFragmentShader, 0, 1, true),
    };
  }, []);

  useEffect(
    () => () => {
      materials.shell.dispose();
      materials.core.dispose();
      materials.ring.dispose();
    },
    [materials],
  );

  // Theme change: update uniform; with a demand loop we must request one frame.
  useEffect(() => {
    materials.shared.uDark.value = dark ? 1 : 0;
    invalidate();
  }, [dark, materials, invalidate]);

  useFrame((state, delta) => {
    const t = reducedMotion ? 2 : state.clock.elapsedTime;
    materials.shared.uTime.value = t;
    if (!root.current || !ringGroup.current || !spin.current) return;

    if (!reducedMotion) {
      // Gentle easing toward the pointer; never aggressive.
      const k = Math.min(1, delta * 2.5);
      smooth.current.x += (pointer.current.x - smooth.current.x) * k;
      smooth.current.y += (pointer.current.y - smooth.current.y) * k;
    }
    const { x, y } = smooth.current;
    root.current.rotation.y = x * 0.3 + Math.sin(t * 0.22) * 0.1;
    root.current.rotation.x = y * 0.18 + Math.cos(t * 0.18) * 0.05;
    root.current.position.y = reducedMotion ? 0 : Math.sin(t * 0.6) * 0.06;
    materials.shared.uLight.value.set(-0.6 + x * 0.8, 0.8 - y * 0.5, 0.7);
    ringGroup.current.rotation.z = t * 0.05;
    spin.current.rotation.z = t * 0.28;
  });

  const segments = lowPower ? 56 : 96;

  return (
    <group ref={root}>
      <mesh material={materials.core} scale={0.62} renderOrder={0}>
        <sphereGeometry args={[1, segments, segments]} />
      </mesh>
      <mesh material={materials.shell} scale={1.05} renderOrder={1}>
        <sphereGeometry args={[1, segments, segments]} />
      </mesh>
      <group ref={ringGroup} rotation={[1.25, 0.25, 0]}>
        <mesh material={materials.ring} renderOrder={2}>
          <torusGeometry args={[1.55, 0.012, 12, 180]} />
        </mesh>
        <group ref={spin}>
          {NODE_COLORS.map((color, i) => {
            const angle = (i / NODE_COLORS.length) * Math.PI * 2;
            return (
              <mesh key={color} position={[Math.cos(angle) * 1.55, Math.sin(angle) * 1.55, 0]} renderOrder={3}>
                <sphereGeometry args={[0.04, 14, 14]} />
                <meshBasicMaterial color={color} toneMapped={false} />
              </mesh>
            );
          })}
        </group>
      </group>
    </group>
  );
}

interface LiquidOrbCanvasProps {
  active: boolean;
  dark: boolean;
  lowPower: boolean;
  reducedMotion: boolean;
  onReady: () => void;
}

export default function LiquidOrbCanvas({ active, dark, lowPower, reducedMotion, onReady }: LiquidOrbCanvasProps) {
  const pointer = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (reducedMotion) return;
    const onMove = (event: PointerEvent) => {
      pointer.current.x = (event.clientX / window.innerWidth) * 2 - 1;
      pointer.current.y = (event.clientY / window.innerHeight) * 2 - 1;
    };
    window.addEventListener("pointermove", onMove, { passive: true });
    return () => window.removeEventListener("pointermove", onMove);
  }, [reducedMotion]);

  return (
    <Canvas
      // Render only while visible; a single frame is enough for reduced motion.
      frameloop={reducedMotion ? "demand" : active ? "always" : "never"}
      dpr={[1, lowPower ? 1.25 : 1.75]}
      camera={{ position: [0, 0, 5], fov: 40 }}
      gl={{ antialias: !lowPower, alpha: true, powerPreference: "high-performance" }}
      onCreated={onReady}
      style={{ position: "absolute", inset: 0 }}
      aria-hidden="true"
    >
      <Scene dark={dark} lowPower={lowPower} reducedMotion={reducedMotion} pointer={pointer} />
    </Canvas>
  );
}
