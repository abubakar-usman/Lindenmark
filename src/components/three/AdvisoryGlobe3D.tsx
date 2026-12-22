"use client";

import { useMemo, useRef } from "react";
import dynamic from "next/dynamic";
import { Canvas, useFrame } from "@react-three/fiber";
import { OrbitControls, Line } from "@react-three/drei";
import * as THREE from "three";
import { OPERATING_LOCATIONS } from "@/config/brand";
import { WebGLErrorBoundary } from "./WebGLErrorBoundary";

function latLngToVec3(lat: number, lng: number, radius: number): THREE.Vector3 {
  const phi = (90 - lat) * (Math.PI / 180);
  const theta = (lng + 180) * (Math.PI / 180);
  const x = -(radius * Math.sin(phi) * Math.cos(theta));
  const z = radius * Math.sin(phi) * Math.sin(theta);
  const y = radius * Math.cos(phi);
  return new THREE.Vector3(x, y, z);
}

function buildArcPoints(
  start: THREE.Vector3,
  end: THREE.Vector3,
  radius: number
): [number, number, number][] {
  const pts: [number, number, number][] = [];
  const steps = 28;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const p = new THREE.Vector3().lerpVectors(start, end, t).normalize();
    const elevation = Math.sin(t * Math.PI) * 0.36;
    p.multiplyScalar(radius + elevation);
    pts.push([p.x, p.y, p.z]);
  }
  return pts;
}

function GlobeScene() {
  const globeRef = useRef<THREE.Group>(null);
  const radius = 1.95;

  const { nodes, arcs } = useMemo(() => {
    const regional = OPERATING_LOCATIONS.map((c) => ({
      ...c,
      vec: latLngToVec3(c.lat, c.lng, radius),
    }));

    const byId = Object.fromEntries(regional.map((r) => [r.id, r]));
    const pairs: Array<[string, string]> = [
      ["ksa", "uae"],
      ["ksa", "uk"],
      ["uae", "uk"],
      ["uk", "usa"],
      ["ksa", "usa"],
    ];

    const corridorArcs = pairs
      .filter(([a, b]) => byId[a] && byId[b])
      .map(([a, b]) => ({
        id: `${a}-${b}`,
        points: buildArcPoints(byId[a].vec, byId[b].vec, radius),
      }));

    return { nodes: regional, arcs: corridorArcs };
  }, []);

  useFrame((_, delta) => {
    if (globeRef.current) {
      globeRef.current.rotation.y += delta * 0.14;
    }
  });

  return (
    <group ref={globeRef} rotation={[0.3, -1.75, 0]}>
      <mesh>
        <sphereGeometry args={[radius - 0.02, 40, 40]} />
        <meshStandardMaterial color="#0D1B2A" roughness={0.85} metalness={0.15} />
      </mesh>
      <mesh>
        <sphereGeometry args={[radius, 24, 18]} />
        <meshBasicMaterial color="#1B4D4E" wireframe transparent opacity={0.45} />
      </mesh>

      {nodes.map((n) => (
        <mesh key={n.id} position={n.vec}>
          <sphereGeometry args={[0.06, 16, 16]} />
          <meshBasicMaterial color="#A9844F" />
        </mesh>
      ))}

      {arcs.map((arc) => (
        <Line
          key={arc.id}
          points={arc.points}
          color="#A9844F"
          lineWidth={1.6}
          transparent
          opacity={0.85}
        />
      ))}
    </group>
  );
}

function GlobeFallback() {
  return (
    <div className="flex h-full min-h-[340px] w-full items-center justify-center rounded-2xl border border-[#A9844F]/25 bg-[#0D1B2A] p-6">
      <svg viewBox="0 0 360 220" className="w-full max-w-md" fill="none">
        <circle cx="180" cy="110" r="88" stroke="#1B4D4E" strokeWidth="1.5" />
        <ellipse cx="180" cy="110" rx="44" ry="88" stroke="#1B4D4E" strokeOpacity="0.6" />
        <ellipse cx="180" cy="110" rx="88" ry="34" stroke="#1B4D4E" strokeOpacity="0.6" />
        <path d="M210 112 Q180 75 152 82" stroke="#A9844F" strokeWidth="1.7" />
        <path d="M152 82 Q125 65 98 88" stroke="#A9844F" strokeWidth="1.7" />
        <path d="M218 108 L210 112" stroke="#A9844F" strokeWidth="1.7" />
        <circle cx="210" cy="112" r="4" fill="#A9844F" />
        <circle cx="218" cy="108" r="4" fill="#A9844F" />
        <circle cx="152" cy="82" r="4" fill="#A9844F" />
        <circle cx="98" cy="88" r="4" fill="#A9844F" />
      </svg>
    </div>
  );
}

function GlobeInner() {
  return (
    <WebGLErrorBoundary fallback={<GlobeFallback />}>
      <div className="h-[360px] sm:h-[420px] w-full rounded-2xl border border-white/10 bg-[#0D1B2A] overflow-hidden">
        <Canvas dpr={[1, 1.5]} camera={{ position: [0, 0.2, 5.1], fov: 42 }}>
          <ambientLight intensity={0.9} />
          <directionalLight position={[5, 4, 5]} intensity={1.2} />
          <GlobeScene />
          <OrbitControls enableZoom={false} enablePan={false} autoRotate={false} />
        </Canvas>
      </div>
    </WebGLErrorBoundary>
  );
}

export const AdvisoryGlobe3D = dynamic(() => Promise.resolve(GlobeInner), {
  ssr: false,
  loading: () => <GlobeFallback />,
});
