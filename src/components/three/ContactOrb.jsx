import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshDistortMaterial, Float } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import { use3DEnabled } from './use3DEnabled';
import { MouseParallaxGroup } from './helpers';

function OrbitRing({ radius, speed, color, opacity }) {
  const ref = useRef();
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.z += delta * speed;
  });

  return (
    <mesh ref={ref} rotation={[Math.PI / 2.2, 0.3, 0]}>
      <torusGeometry args={[radius, 0.012, 8, 64]} />
      <meshBasicMaterial color={color} transparent opacity={opacity} />
    </mesh>
  );
}

function GlowingOrb() {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.rotation.x = state.clock.elapsedTime * 0.15;
      ref.current.rotation.y = state.clock.elapsedTime * 0.2;
    }
  });

  return (
    <Float speed={2} floatIntensity={0.5}>
      <mesh ref={ref} scale={1.1}>
        <sphereGeometry args={[1, 32, 32]} />
        <MeshDistortMaterial
          color="#10b981"
          emissive="#064e3b"
          emissiveIntensity={0.5}
          roughness={0.15}
          metalness={0.85}
          distort={0.4}
          speed={2.5}
          transparent
          opacity={0.9}
        />
      </mesh>
      <mesh scale={1.35}>
        <icosahedronGeometry args={[1, 0]} />
        <meshBasicMaterial color="#06b6d4" wireframe transparent opacity={0.15} />
      </mesh>
    </Float>
  );
}

function ContactOrbInner() {
  return (
    <MouseParallaxGroup intensity={0.5}>
      <ambientLight intensity={0.3} />
      <pointLight position={[2, 2, 2]} intensity={1.3} color="#10b981" />
      <pointLight position={[-2, -1, 1]} intensity={0.6} color="#06b6d4" />
      <OrbitRing radius={1.5} speed={0.4} color="#10b981" opacity={0.35} />
      <OrbitRing radius={1.85} speed={-0.25} color="#06b6d4" opacity={0.25} />
      <OrbitRing radius={2.2} speed={0.15} color="#8b5cf6" opacity={0.15} />
      <GlowingOrb />
    </MouseParallaxGroup>
  );
}

const ContactOrb = () => {
  const enabled = use3DEnabled();
  if (!enabled) {
    return (
      <div className="absolute -top-4 -right-4 w-32 h-32 rounded-full bg-emerald-500/10 blur-2xl pointer-events-none" />
    );
  }

  return (
    <SceneCanvas className="!absolute -top-8 -right-8 w-56 h-56 opacity-90">
      <Canvas camera={{ position: [0, 0, 3.5], fov: 45 }} gl={{ alpha: true, antialias: true }} dpr={[1, 1.5]}>
        <ContactOrbInner />
      </Canvas>
    </SceneCanvas>
  );
};

export default ContactOrb;
