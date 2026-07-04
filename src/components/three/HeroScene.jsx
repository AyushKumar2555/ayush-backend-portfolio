import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Stars, Sparkles } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import { use3DEnabled } from './use3DEnabled';
import { MouseParallaxGroup, RotatingGroup } from './helpers';

function FloatingCube({ position, color, scale = 0.12, speed = 1 }) {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * speed * 0.5;
      ref.current.rotation.z = state.clock.elapsedTime * speed * 0.3;
    }
  });

  return (
    <Float speed={speed} floatIntensity={0.8}>
      <mesh ref={ref} position={position} scale={scale}>
        <boxGeometry />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.45} />
      </mesh>
    </Float>
  );
}

function WireCore() {
  const group = useRef();

  useFrame((_, delta) => {
    if (group.current) {
      group.current.rotation.x += delta * 0.1;
      group.current.rotation.y += delta * 0.15;
    }
  });

  return (
    <group ref={group} position={[2.2, 0.2, 0]}>
      <Float speed={1.5} rotationIntensity={0.4} floatIntensity={0.7}>
        <mesh>
          <icosahedronGeometry args={[1.4, 1]} />
          <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.4} />
        </mesh>
        <mesh scale={0.65}>
          <octahedronGeometry args={[1, 0]} />
          <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.25} />
        </mesh>
      </Float>
      <RotatingGroup speed={0.35}>
        <mesh rotation={[Math.PI / 4, 0, 0]}>
          <torusGeometry args={[1.8, 0.02, 8, 64]} />
          <meshBasicMaterial color="#06b6d4" transparent opacity={0.55} />
        </mesh>
        <mesh rotation={[Math.PI / 3, Math.PI / 4, 0]}>
          <torusGeometry args={[2.2, 0.015, 6, 48]} />
          <meshBasicMaterial color="#10b981" transparent opacity={0.3} />
        </mesh>
      </RotatingGroup>
      <RotatingGroup speed={-0.25} axis="x">
        <mesh>
          <torusKnotGeometry args={[0.9, 0.025, 64, 8, 2, 3]} />
          <meshBasicMaterial color="#8b5cf6" wireframe transparent opacity={0.2} />
        </mesh>
      </RotatingGroup>
    </group>
  );
}

function Particles({ count = 200 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 12;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 10;
    }
    return arr;
  }, [count]);

  useFrame((_, delta) => {
    if (ref.current) {
      ref.current.rotation.y += delta * 0.03;
      ref.current.rotation.x += delta * 0.01;
    }
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={positions} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.04} color="#34d399" transparent opacity={0.6} sizeAttenuation />
    </points>
  );
}

const cubes = [
  { pos: [-3, 1.5, -2], color: '#10b981', scale: 0.1 },
  { pos: [3.5, -1, -1], color: '#06b6d4', scale: 0.08 },
  { pos: [-2, -2, 1], color: '#8b5cf6', scale: 0.09 },
  { pos: [1, 2.5, -3], color: '#f59e0b', scale: 0.07 },
  { pos: [4, 1, 2], color: '#10b981', scale: 0.11 },
];

function HeroSceneInner() {
  return (
    <MouseParallaxGroup intensity={0.6}>
      <ambientLight intensity={0.35} />
      <pointLight position={[4, 4, 4]} intensity={0.9} color="#10b981" />
      <pointLight position={[-3, -2, 2]} intensity={0.4} color="#06b6d4" />
      <Stars radius={80} depth={40} count={1200} factor={3} saturation={0} fade speed={0.4} />
      <Sparkles count={40} scale={[14, 10, 8]} size={1.2} speed={0.25} opacity={0.35} color="#10b981" />
      <Particles />
      <WireCore />
      {cubes.map((c, i) => (
        <FloatingCube key={i} position={c.pos} color={c.color} scale={c.scale} speed={0.8 + i * 0.2} />
      ))}
    </MouseParallaxGroup>
  );
}

const HeroScene = () => {
  const enabled = use3DEnabled();
  if (!enabled) return null;

  return (
    <SceneCanvas className="opacity-80">
      <Canvas
        camera={{ position: [0, 0, 6], fov: 50 }}
        gl={{ alpha: true, antialias: true, powerPreference: 'high-performance' }}
        dpr={[1, 1.5]}
      >
        <HeroSceneInner />
      </Canvas>
    </SceneCanvas>
  );
};

export default HeroScene;
