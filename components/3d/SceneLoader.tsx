'use client';

import React from 'react';

export const SceneLoader: React.FC = () => {
  return (
    <group>
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[2, 32, 32]} />
        <meshStandardMaterial
          color="#6a4aff"
          emissive="#6a4aff"
          emissiveIntensity={0.5}
        />
      </mesh>
    </group>
  );
};
