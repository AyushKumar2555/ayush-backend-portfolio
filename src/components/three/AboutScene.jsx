import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import { use3DEnabled } from './use3DEnabled';
import { RotatingGroup } from './helpers';

function DataHelix() {
  const group = useRef();
  const count = 24;

  useFrame((state) => {
    if (group.current) group.current.rotation.y = state.clock.elapsedTime * 0.08;
  });

  return (
    <group ref={group} position={[2.5, 0, 0]}>
      {Array.from({ length: count }).map((_, i) => {
        const t = i / count;
        const angle = t * Math.PI * 4;
        const y = (t - 0.5) * 5;
        const x = Math.cos(angle) * 0.8;
        const z = Math.sin(angle) * 0.8;
        return (
          <mesh key={i} position={[x, y, z]}>
            <sphereGeometry args={[0.05, 8, 8]} />
            <meshBasicMaterial color={i % 2 === 0 ? '#10b981' : '#06b6d4'} transparent opacity={0.7} />
          </mesh>
        );
      })}
      <RotatingGroup speed={0.2}>
        <mesh>
          <torusGeometry args={[1.2, 0.012, 8, 48]} />
          <meshBasicMaterial color="#10b981" transparent opacity={0.35} />
        </mesh>
      </RotatingGroup>
    </group>
  );
}

function StackLayers() {
  return (
    <Float speed={1.5} floatIntensity={0.4}>
      <group position={[-2, 0, 0]}>
        {[0, 1, 2, 3].map((i) => (
          <mesh key={i} position={[0, i * 0.35 - 0.5, 0]}>
            <boxGeometry args={[1.4, 0.12, 1.4]} />
            <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.25 + i * 0.08} />
          </mesh>
        ))}
      </group>
    </Float>
  );
}

function AboutSceneInner() {
  return (
    <>
      <ambientLight intensity={0.4} />
      <Sparkles count={25} scale={[8, 6, 6]} size={1} speed={0.2} opacity={0.3} color="#06b6d4" />
      <DataHelix />
      <StackLayers />
    </>
  );
}

const AboutScene = () => {
  const enabled = use3DEnabled();
  if (!enabled) return null;

  return (
    <SceneCanvas className="opacity-45 h-full min-h-[400px] -right-20 top-0 w-1/2">
      <Canvas camera={{ position: [0, 0, 6], fov: 45 }} gl={{ alpha: true, antialias: true }} dpr={[1, 1.25]}>
        <AboutSceneInner />
      </Canvas>
    </SceneCanvas>
  );
};

export default AboutScene;
