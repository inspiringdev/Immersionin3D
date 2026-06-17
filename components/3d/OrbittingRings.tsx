'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Group, TorusGeometry, MeshStandardMaterial } from 'three';

const RingComponent: React.FC<{
  scale: number;
  rotationAxis: [number, number, number];
  color: string;
  speed: number;
}> = ({ scale, rotationAxis, color, speed }) => {
  const mesh = useRef<Group>(null);

  const geometry = useMemo(() => new TorusGeometry(scale, 0.15, 32, 100), [scale]);
  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.3,
        metalness: 0.7,
        roughness: 0.3,
        transparent: true,
        opacity: 0.8,
      }),
    [color]
  );

  useFrame((state) => {
    if (!mesh.current) return;

    if (rotationAxis[0]) mesh.current.rotation.x += speed;
    if (rotationAxis[1]) mesh.current.rotation.y += speed;
    if (rotationAxis[2]) mesh.current.rotation.z += speed;
  });

  return (
    <group ref={mesh}>
      <mesh geometry={geometry} material={material} castShadow receiveShadow />
    </group>
  );
};

export const OrbittingRings: React.FC = () => {
  return (
    <group>
      <RingComponent
        scale={5}
        rotationAxis={[1, 0, 0]}
        color="#3acfff"
        speed={0.002}
      />
      <RingComponent
        scale={7}
        rotationAxis={[0, 1, 0]}
        color="#6a4aff"
        speed={0.0015}
      />
      <RingComponent
        scale={9}
        rotationAxis={[0, 0, 1]}
        color="#ff6b9d"
        speed={0.001}
      />
      <RingComponent
        scale={6}
        rotationAxis={[1, 1, 1]}
        color="#3acfff"
        speed={0.0008}
      />
    </group>
  );
};
