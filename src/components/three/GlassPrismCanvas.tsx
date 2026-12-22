"use client";

import { useRef } from "react";
import dynamic from "next/dynamic";
import { Canvas, useFrame } from "@react-three/fiber";
import type * as THREE from "three";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

function PrismMesh() {
  const groupRef = useRef<THREE.Group>(null);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.22;
    groupRef.current.rotation.x = Math.sin(performance.now() * 0.0004) * 0.12;
  });

  return (
    <group ref={groupRef}>
      <mesh>
        <octahedronGeometry args={[1.65, 0]} />
        <meshPhysicalMaterial
          color="#1B4D4E"
          roughness={0.18}
          metalness={0.2}
          transmission={0.45}
          transparent
          opacity={0.78}
        />
      </mesh>
      <mesh scale={1.12}>
        <octahedronGeometry args={[1.65, 0]} />
        <meshBasicMaterial color="#A9844F" wireframe transparent opacity={0.48} />
      </mesh>
    </group>
  );
}

function PrismFallback() {
  return (
    <div className="flex h-full w-full items-center justify-center opacity-80">
      <svg viewBox="0 0 240 240" className="h-56 w-56" fill="none">
        <polygon
          points="120,20 210,120 120,220 30,120"
          stroke="#A9844F"
          strokeWidth="1.2"
          fill="rgba(27,77,78,0.22)"
        />
        <line x1="120" y1="20" x2="120" y2="220" stroke="#EFECE6" strokeOpacity="0.3" />
        <line x1="30" y1="120" x2="210" y2="120" stroke="#EFECE6" strokeOpacity="0.3" />
      </svg>
    </div>
  );
}

function PrismInner() {
  return (
    <WebGLErrorBoundary fallback={<PrismFallback />}>
      <div className="h-full w-full min-h-[260px]">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0, 5.2], fov: 40 }}>
          <ambientLight intensity={0.85} />
          <directionalLight position={[4, 5, 4]} intensity={1.4} color="#EFECE6" />
          <pointLight position={[-4, -3, 3]} intensity={0.9} color="#A9844F" />
          <PrismMesh />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

export const GlassPrismCanvas = dynamic(() => Promise.resolve(PrismInner), {
  ssr: false,
  loading: () => <PrismFallback />,
});
