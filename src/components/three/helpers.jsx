import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export function MouseParallaxGroup({ children, intensity = 0.4 }) {
  const group = useRef();

  useFrame((state) => {
    if (!group.current) return;
    const targetY = state.pointer.x * intensity * 0.3;
    const targetX = -state.pointer.y * intensity * 0.2;
    group.current.rotation.y = THREE.MathUtils.lerp(group.current.rotation.y, targetY, 0.04);
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, targetX, 0.04);
  });

  return <group ref={group}>{children}</group>;
}

export function RotatingGroup({ children, speed = 0.2, axis = 'y' }) {
  const ref = useRef();

  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation[axis] += delta * speed;
  });

  return <group ref={ref}>{children}</group>;
}
