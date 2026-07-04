import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import { use3DEnabled } from './use3DEnabled';

function ServerRack({ position, delay = 0 }) {
  const group = useRef();

  useFrame((state) => {
    if (group.current) {
      group.current.rotation.y = Math.sin(state.clock.elapsedTime * 0.3 + delay) * 0.15;
    }
  });

  return (
    <group ref={group} position={position}>
      <Float speed={1} floatIntensity={0.3}>
        {[0, 1, 2].map((i) => (
          <mesh key={i} position={[0, i * 0.5 - 0.5, 0]}>
            <boxGeometry args={[0.8, 0.35, 0.5]} />
            <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.35 + i * 0.1} />
          </mesh>
        ))}
        <mesh position={[0, 0, 0.26]}>
          <planeGeometry args={[0.6, 1.2]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.08} />
        </mesh>
      </Float>
    </group>
  );
}

function OrbitRing() {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * 0.15;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2.5, 0, 0]}>
      <torusGeometry args={[2.5, 0.01, 8, 80]} />
      <meshBasicMaterial color="#10b981" transparent opacity={0.2} />
    </mesh>
  );
}

function ExperienceSceneInner() {
  return (
    <>
      <ambientLight intensity={0.45} />
      <OrbitRing />
      <ServerRack position={[-1.8, 0, 0]} delay={0} />
      <ServerRack position={[0.5, 0.3, -0.5]} delay={1.5} />
      <ServerRack position={[2, -0.2, 0.3]} delay={3} />
    </>
  );
}

const ExperienceScene = () => {
  const enabled = use3DEnabled();
  if (!enabled) return null;

  return (
    <SceneCanvas className="opacity-40 h-72 -left-16 top-1/2 -translate-y-1/2 w-96 hidden lg:block">
      <Canvas camera={{ position: [0, 0, 5], fov: 42 }} gl={{ alpha: true, antialias: true }} dpr={[1, 1.25]}>
        <ExperienceSceneInner />
      </Canvas>
    </SceneCanvas>
  );
};

export default ExperienceScene;
