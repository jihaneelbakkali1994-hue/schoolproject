"use client";

import { Canvas } from "@react-three/fiber";
import { Environment, Float, OrbitControls } from "@react-three/drei";
import { Suspense, type ReactNode } from "react";

type SceneProps = {
  children: ReactNode;
};

export function Scene({ children }: SceneProps) {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      dpr={[1, 2]}
      frameloop="demand"
    >
      <Suspense fallback={null}>
        <ambientLight intensity={0.5} />
        <directionalLight position={[10, 10, 5]} intensity={1} />
        <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
          {children}
        </Float>
        <Environment preset="city" />
        <OrbitControls enableDamping dampingFactor={0.05} enableZoom={false} />
      </Suspense>
    </Canvas>
  );
}
