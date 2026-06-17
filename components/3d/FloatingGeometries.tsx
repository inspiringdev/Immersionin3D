'use client';

import React, { useRef, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import {
  Group,
  IcosahedronGeometry,
  OctahedronGeometry,
  DodecahedronGeometry,
  MeshStandardMaterial,
} from 'three';

interface FloatingShapeProps {
  position: [number, number, number];
  scale: number;
  color: string;
  geometry: IcosahedronGeometry | OctahedronGeometry | DodecahedronGeometry;
  speed: number;
}

const FloatingShape: React.FC<FloatingShapeProps> = ({
  position,
  scale,
  color,
  geometry,
  speed,
}) => {
  const mesh = useRef<Group>(null);

  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color,
        emissive: color,
        emissiveIntensity: 0.2,
        metalness: 0.6,
        roughness: 0.4,
      }),
    [color]
  );

  useFrame((state) => {
    if (!mesh.current) return;

    mesh.current.rotation.x += speed * 0.5;
    mesh.current.rotation.y += speed * 0.7;
    mesh.current.position.y += Math.sin(state.clock.elapsedTime * speed) * 0.003;
  });

  return (
    <group ref={mesh} position={position} scale={scale}>
      <mesh geometry={geometry} material={material} castShadow receiveShadow />
    </group>
  );
};

export const FloatingGeometries: React.FC = () => {
  const icoGeometry = useMemo(() => new IcosahedronGeometry(1, 4), []);
  const octGeometry = useMemo(() => new OctahedronGeometry(1, 2), []);
  const dodGeometry = useMemo(() => new DodecahedronGeometry(1, 0), []);

  return (
    <group>
      <FloatingShape
        position={[-6, 4, -5]}
        scale={1.5}
        color="#6a4aff"
        geometry={icoGeometry}
        speed={0.005}
      />
      <FloatingShape
        position={[6, -3, 4]}
        scale={1.2}
        color="#ff6b9d"
        geometry={octGeometry}
        speed={0.008}
      />
      <FloatingShape
        position={[3, 5, 6]}
        scale={1.3}
        color="#3acfff"
        geometry={dodGeometry}
        speed={0.006}
      />
      <FloatingShape
        position={[-4, -4, -6]}
        scale={1.4}
        color="#ff6b9d"
        geometry={icoGeometry}
        speed={0.004}
      />
      <FloatingShape
        position={[5, 3, -7]}
        scale={1.1}
        color="#6a4aff"
        geometry={octGeometry}
        speed={0.007}
      />
    </group>
  );
};
