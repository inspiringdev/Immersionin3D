'use client';

import React, { useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { TorusKnotGeometry, MeshStandardMaterial, Group, Mesh } from 'three';
import { useAppStore } from '@/store/appStore';

export const TorusKnot: React.FC = () => {
  const mesh = useRef<Mesh>(null);
  const groupRef = useRef<Group>(null);
  const { activeObject, autoRotate } = useAppStore();
  const { raycaster, mouse: threeMousePos, camera } = useThree();

  const geometry = useMemo(() => new TorusKnotGeometry(3, 1, 100, 16), []);
  const material = useMemo(
    () =>
      new MeshStandardMaterial({
        color: 0x6a4aff,
        emissive: 0x6a4aff,
        emissiveIntensity: 0.5,
        metalness: 0.8,
        roughness: 0.2,
      }),
    []
  );

  const isActive = activeObject === 'torusKnot';

  useFrame((state) => {
    if (!mesh.current || !groupRef.current) return;

    // Auto rotation
    if (autoRotate) {
      groupRef.current.rotation.x += 0.002;
      groupRef.current.rotation.y += 0.003;
    }

    // Hover animation
    if (isActive) {
      mesh.current.scale.lerp(
        { x: 1.15, y: 1.15, z: 1.15 } as any,
        0.1
      );
      (material as any).emissiveIntensity = Math.sin(state.clock.elapsedTime * 2) * 0.3 + 0.7;
    } else {
      mesh.current.scale.lerp({ x: 1, y: 1, z: 1 } as any, 0.1);
      (material as any).emissiveIntensity = 0.5;
    }

    // Gentle bobbing motion
    groupRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.5) * 0.5;
  });

  const handleClick = () => {
    useAppStore.setState({ activeObject: isActive ? null : 'torusKnot' });
  };

  return (
    <group ref={groupRef}>
      <mesh
        ref={mesh}
        geometry={geometry}
        material={material}
        onClick={handleClick}
        castShadow
        receiveShadow
      />

      {/* Glowing core */}
      <mesh position={[0, 0, 0]}>
        <sphereGeometry args={[1.5, 32, 32]} />
        <meshStandardMaterial
          color={0xff6b9d}
          emissive={0xff6b9d}
          emissiveIntensity={0.4}
          transparent={true}
          opacity={0.3}
        />
      </mesh>
    </group>
  );
};

import { useMemo } from 'react';
