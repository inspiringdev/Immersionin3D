'use client';

import React, { useRef, useEffect } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import { Vector3 } from 'three';
import { useMouse } from '@/hooks/useMouse';

export const CameraController: React.FC = () => {
  const { camera } = useThree();
  const mouse = useMouse();
  const targetPosition = useRef(new Vector3(0, 0, 15));
  const targetLookAt = useRef(new Vector3(0, 0, 0));

  useEffect(() => {
    camera.position.set(0, 3, 15);
    camera.lookAt(0, 0, 0);
  }, [camera]);

  useFrame(() => {
    // Mouse-follow camera
    const mouseX = (mouse.x / window.innerWidth) * 2 - 1;
    const mouseY = -(mouse.y / window.innerHeight) * 2 + 1;

    targetPosition.current.x = mouseX * 8;
    targetPosition.current.y = 3 + mouseY * 5;
    targetPosition.current.z = 15 - Math.abs(mouseX) * 3;

    // Smooth camera movement with damping
    camera.position.lerp(targetPosition.current, 0.05);

    // Look at target with slight offset
    targetLookAt.current.x = mouseX * 2;
    targetLookAt.current.y = 0 + mouseY * 2;
    targetLookAt.current.z = 0;

    const currentLookAt = new Vector3();
    camera.getWorldDirection(currentLookAt);
    const targetDir = targetLookAt.current.clone().normalize();
    currentLookAt.lerp(targetDir, 0.02);

    camera.lookAt(targetLookAt.current);
  });

  return null;
};
