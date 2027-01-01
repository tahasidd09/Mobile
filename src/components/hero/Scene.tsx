"use client";
import { useEffect, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { ContactShadows, Environment, Lightformer, Sparkles } from "@react-three/drei";
import * as THREE from "three";
import { earbud, earbudCase } from "@/lib/models";

const { damp } = THREE.MathUtils;

/** Frees geometries and materials created outside R3F's JSX tree. */
function disposeTree(o: THREE.Object3D) {
  o.traverse((c) => {
    if (c instanceof THREE.Mesh) { c.geometry.dispose(); (Array.isArray(c.material) ? c.material : [c.material]).forEach((m) => m.dispose()); }
  });
}

function Product({ lite, still, pointer }: { lite: boolean; still: boolean; pointer: React.RefObject<{ x: number; y: number }> }) {
  const parts = useMemo(() => ({ kase: earbudCase("#d5d7e1"), left: earbud("#d5d7e1", true, -1), right: earbud("#d5d7e1", true, 1) }), []);
  useEffect(() => () => Object.values(parts).forEach(disposeTree), [parts]);
  const rig = useRef<THREE.Group>(null);
  const kase = useRef<THREE.Group>(null);
  const left = useRef<THREE.Group>(null);
  const right = useRef<THREE.Group>(null);
  const intro = useRef(still ? 1 : 0);
  const width = useThree((s) => s.viewport.width);
  const scale = Math.min(1, width / 5.4);

  useFrame((state, dt) => {
    const t = still ? 0 : state.clock.elapsedTime;
    intro.current = Math.min(1, intro.current + dt / 2.2);
    const e = 1 - Math.pow(1 - intro.current, 3);
    const scroll = still ? 0 : Math.min(1, window.scrollY / window.innerHeight);
    const px = still ? 0 : pointer.current.x, py = still ? 0 : pointer.current.y;
    const r = rig.current!;
    r.rotation.y = damp(r.rotation.y, px * 0.45 + scroll * 0.9, 4, dt);
    r.rotation.x = damp(r.rotation.x, py * 0.18, 4, dt);
    // the lid opens and the buds lift out on entrance, then drift
    (kase.current!.children[0].userData.lid as THREE.Group).rotation.x = -1.9 * e;
    kase.current!.position.y = -0.65 + Math.sin(t * 0.8) * 0.06;
    kase.current!.rotation.y = -0.35 + Math.sin(t * 0.3) * 0.08;
    const lift = e + scroll * 0.5;
    left.current!.position.set(-0.45 - 1.05 * e, -0.7 + 1.65 * lift + Math.sin(t * 1.1) * 0.09, 0.5 * e);
    right.current!.position.set(0.45 + 1.05 * e, -0.7 + 1.25 * lift + Math.sin(t * 1.1 + 2) * 0.09, 0.8 * e);
    left.current!.rotation.set(0.15, 0.5 + Math.sin(t * 0.5) * 0.2 + px * 0.3, 0.3 * e);
    right.current!.rotation.set(-0.05, -0.55 + Math.sin(t * 0.45) * 0.2 + px * 0.3, -0.35 * e);
    const cam = state.camera;
    cam.position.x = damp(cam.position.x, px * 0.5, 2, dt);
    cam.position.y = damp(cam.position.y, 0.7 - py * 0.35, 2, dt);
    cam.position.z = damp(cam.position.z, 7.4 + (1 - e) * 2 + scroll, 3, dt);
    cam.lookAt(0, 0, 0);
  });

  return (
    <group ref={rig} scale={scale}>
      <group ref={kase}><primitive object={parts.kase} /></group>
      <group ref={left}><primitive object={parts.left} /></group>
      <group ref={right}><primitive object={parts.right} /></group>
      <ContactShadows position={[0, -2.1, 0]} opacity={0.7} scale={8} blur={2.6} far={4} resolution={lite ? 256 : 512} frames={still ? 1 : Infinity} color="#000000" />
    </group>
  );
}

export default function Scene({ lite, still, active, onReady }: { lite: boolean; still: boolean; active: boolean; onReady: () => void }) {
  const pointer = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const move = (e: PointerEvent) => { pointer.current = { x: (e.clientX / window.innerWidth) * 2 - 1, y: (e.clientY / window.innerHeight) * 2 - 1 }; };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, []);
  return (
    <Canvas aria-hidden dpr={lite ? [1, 1.5] : [1, 2]} camera={{ position: [0, 0.7, 9], fov: 35 }} frameloop={!active ? "never" : still ? "demand" : "always"}
      gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }} onCreated={() => onReady()} style={{ touchAction: "pan-y" }}>
      <ambientLight intensity={0.25} />
      <directionalLight position={[-4, 5, 5]} intensity={1.8} />
      <directionalLight position={[5, 1, -3]} intensity={6} color="#2a45ff" />
      <spotLight position={[0, 6, 2]} angle={0.5} penumbra={1} intensity={30} color="#ffffff" />
      <Product lite={lite} still={still} pointer={pointer} />
      <Sparkles count={lite ? 30 : 90} scale={[10, 6, 4]} size={2} speed={still ? 0 : 0.25} opacity={0.5} color="#B3B4BD" />
      {/* studio lights built in-scene, so no HDR download is needed */}
      <Environment resolution={lite ? 64 : 256} frames={1}>
        <Lightformer intensity={2} position={[0, 4, 2]} scale={[8, 2, 1]} />
        <Lightformer intensity={1} position={[-5, 0, 2]} rotation-y={Math.PI / 2} scale={[6, 1, 1]} />
        <Lightformer intensity={4} color="#0A21C0" position={[5, 0, 0]} rotation-y={-Math.PI / 2} scale={[6, 3, 1]} />
        <Lightformer intensity={0.6} color="#B3B4BD" position={[0, 0, 6]} scale={[4, 4, 1]} />
      </Environment>
    </Canvas>
  );
}
