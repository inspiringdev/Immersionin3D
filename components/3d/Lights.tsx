'use client';

import React, { useRef } from 'react';
import { useHelper } from '@react-three/drei';
import { DirectionalLightHelper, PointLightHelper } from 'three';

export const Lights: React.FC = () => {
  const dirLightRef = useRef(null);
  const pointLightRef = useRef(null);

  // Uncomment to visualize light helpers during development
  // useHelper(dirLightRef, DirectionalLightHelper, 5, '#ff0000');
  // useHelper(pointLightRef, PointLightHelper, 5, '#00ff00');

  return (
    <>
      {/* Ambient light - general scene illumination */}
      <ambientLight intensity={0.5} color="#ffffff" />

      {/* Directional light - main light source */}
      <directionalLight
        ref={dirLightRef}
        position={[5, 10, 5]}
        intensity={1.2}
        color="#ffffff"
        castShadow
        shadow-mapSize-width={2048}
        shadow-mapSize-height={2048}
        shadow-camera-far={50}
        shadow-camera-left={-20}
        shadow-camera-right={20}
        shadow-camera-top={20}
        shadow-camera-bottom={-20}
      />

      {/* Point light 1 - accent light (purple) */}
      <pointLight
        position={[-8, 3, 5]}
        intensity={0.8}
        color="#6a4aff"
        castShadow
        decay={2}
      />

      {/* Point light 2 - accent light (pink) */}
      <pointLight
        position={[8, 3, -5]}
        intensity={0.7}
        color="#ff6b9d"
        castShadow
        decay={2}
      />

      {/* Point light 3 - accent light (cyan) */}
      <pointLight
        ref={pointLightRef}
        position={[0, -5, 8]}
        intensity={0.6}
        color="#3acfff"
        castShadow
        decay={2}
      />

      {/* Fill light - prevent harsh shadows */}
      <directionalLight
        position={[-5, 5, -10]}
        intensity={0.4}
        color="#ffffff"
      />
    </>
  );
};
