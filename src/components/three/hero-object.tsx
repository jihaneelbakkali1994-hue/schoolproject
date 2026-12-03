"use client";

import { useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { type Mesh } from "three";

export function HeroObject() {
  const meshRef = useRef<Mesh>(null);

  useFrame((state) => {
    if (meshRef.current) {
      meshRef.current.rotation.x = state.clock.elapsedTime * 0.2;
      meshRef.current.rotation.y = state.clock.elapsedTime * 0.3;
    }
  });

  return (
    <mesh ref={meshRef}>
      <icosahedronGeometry args={[1, 1]} />
      <meshStandardMaterial
        color="#6366f1"
        metalness={0.6}
        roughness={0.2}
        emissive="#1e1b4b"
        emissiveIntensity={0.3}
      />
    </mesh>
  );
}
