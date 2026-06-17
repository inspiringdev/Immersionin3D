'use client';

import React, { useRef, useEffect, useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { Points, PointsMaterial } from 'three';
import { useMouse } from '@/hooks/useMouse';

interface ParticlesProps {
  count?: number;
  speed?: number;
}

export const Particles: React.FC<ParticlesProps> = ({ count = 15000, speed = 0.3 }) => {
  const mesh = useRef<Points>(null);
  const mouse = useMouse();
  const groupRef = useRef({
    particlesData: [] as Array<{
      x: number;
      y: number;
      z: number;
      vx: number;
      vy: number;
      vz: number;
    }>,
  });

  // Generate particles
  const { positions, colors } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    // Color palette: purple to pink to cyan
    const colorPalette = [
      { r: 106 / 255, g: 74 / 255, b: 255 / 255 },    // #6a4aff
      { r: 255 / 255, g: 107 / 255, b: 157 / 255 },   // #ff6b9d
      { r: 58 / 255, g: 207 / 255, b: 255 / 255 },    // #3acfff
    ];

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;

      // Random spherical distribution
      const radius = 8 + Math.random() * 12;
      const theta = Math.random() * Math.PI * 2;
      const phi = Math.acos(2 * Math.random() - 1);

      positions[i3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
      positions[i3 + 2] = radius * Math.cos(phi);

      // Store particle data for animation
      groupRef.current.particlesData.push({
        x: positions[i3],
        y: positions[i3 + 1],
        z: positions[i3 + 2],
        vx: (Math.random() - 0.5) * 0.02,
        vy: (Math.random() - 0.5) * 0.02,
        vz: (Math.random() - 0.5) * 0.02,
      });

      // Color gradient
      const colorIndex = Math.floor(Math.random() * colorPalette.length);
      const color = colorPalette[colorIndex];
      colors[i3] = color.r;
      colors[i3 + 1] = color.g;
      colors[i3 + 2] = color.b;
    }

    return { positions, colors };
  }, [count]);

  useFrame((state) => {
    if (!mesh.current) return;

    const positions = mesh.current.geometry.attributes.position.array as Float32Array;
    const mouseX = (mouse.x / window.innerWidth) * 2 - 1;
    const mouseY = -(mouse.y / window.innerHeight) * 2 + 1;

    for (let i = 0; i < count; i++) {
      const i3 = i * 3;
      const particle = groupRef.current.particlesData[i];

      // Wave motion
      particle.y += Math.sin(state.clock.elapsedTime * speed + particle.x) * 0.001;
      particle.z += Math.cos(state.clock.elapsedTime * speed + particle.y) * 0.001;

      // Mouse interaction
      const dx = positions[i3] - mouseX * 10;
      const dy = positions[i3 + 1] - mouseY * 10;
      const distance = Math.sqrt(dx * dx + dy * dy);

      if (distance < 5) {
        const force = (5 - distance) / 5;
        particle.vx += (dx / distance) * force * 0.02;
        particle.vy += (dy / distance) * force * 0.02;
      }

      // Apply velocity with damping
      particle.vx *= 0.99;
      particle.vy *= 0.99;
      particle.vz *= 0.99;

      particle.x += particle.vx;
      particle.y += particle.vy;
      particle.z += particle.vz;

      // Boundary wrapping
      const boundRadius = 20;
      const currentRadius = Math.sqrt(
        particle.x ** 2 + particle.y ** 2 + particle.z ** 2
      );

      if (currentRadius > boundRadius) {
        const scale = boundRadius / currentRadius;
        particle.x *= scale;
        particle.y *= scale;
        particle.z *= scale;
      }

      positions[i3] = particle.x;
      positions[i3 + 1] = particle.y;
      positions[i3 + 2] = particle.z;
    }

    mesh.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={mesh}>
      <bufferGeometry>
        <bufferAttribute
          attach="attributes-position"
          count={count}
          array={positions}
          itemSize={3}
        />
        <bufferAttribute
          attach="attributes-color"
          count={count}
          array={colors}
          itemSize={3}
        />
      </bufferGeometry>
      <pointsMaterial
        size={Math.random() * 0.25 + 0.05}
        sizeAttenuation={true}
        transparent={true}
        vertexColors={true}
        blending={2} // AdditiveBlending
      />
    </points>
  );
};
