'use client';

import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Preload, PerspectiveCamera } from '@react-three/drei';
import { Lights } from './Lights';
import { Particles } from './Particles';
import { TorusKnot } from './TorusKnot';
import { OrbittingRings } from './OrbittingRings';
import { FloatingGeometries } from './FloatingGeometries';
import { CameraController } from './CameraController';
import { EffectsSimplified } from './Effects';
import { SceneLoader } from './SceneLoader';

export const Scene: React.FC = () => {
  return (
    <Canvas
      className="w-full h-screen"
      gl={{
        antialias: true,
        alpha: true,
        pixelRatio: typeof window !== 'undefined' ? window.devicePixelRatio : 1,
        powerPreference: 'high-performance',
      }}
      dpr={[1, 2]}
    >
      <PerspectiveCamera
        makeDefault
        position={[0, 3, 15]}
        fov={75}
        near={0.1}
        far={1000}
      />

      <Suspense fallback={<SceneLoader />}>
        <Lights />
        <Particles count={15000} speed={0.3} />
        <TorusKnot />
        <OrbittingRings />
        <FloatingGeometries />
        <CameraController />
        <EffectsSimplified />
        <Preload all />
      </Suspense>
    </Canvas>
  );
};
