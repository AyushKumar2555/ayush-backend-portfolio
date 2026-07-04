import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';
import { useRef } from 'react';
import SceneCanvas from './SceneCanvas';
import { use3DEnabled } from './use3DEnabled';

function SlowStars() {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.015;
  });

  return (
    <group ref={ref}>
      <Stars radius={100} depth={60} count={2000} factor={2.5} saturation={0} fade speed={0.15} />
    </group>
  );
}

const BackgroundScene = () => {
  const enabled = use3DEnabled();
  if (!enabled) return null;

  return (
    <SceneCanvas className="fixed inset-0 opacity-30 z-0">
      <Canvas camera={{ position: [0, 0, 1], fov: 75 }} gl={{ alpha: true, antialias: false }} dpr={[1, 1]}>
        <SlowStars />
      </Canvas>
    </SceneCanvas>
  );
};

export default BackgroundScene;
