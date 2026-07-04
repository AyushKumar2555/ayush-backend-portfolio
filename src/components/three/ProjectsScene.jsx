import { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line } from '@react-three/drei';
import SceneCanvas from './SceneCanvas';
import { use3DEnabled } from './use3DEnabled';
import { MouseParallaxGroup } from './helpers';

const nodes = [
  { pos: [-1.8, 0.6, 0], color: '#10b981', size: 0.2 },
  { pos: [0, -0.4, 0.6], color: '#06b6d4', size: 0.16 },
  { pos: [1.8, 0.5, -0.4], color: '#8b5cf6', size: 0.18 },
  { pos: [0.6, 1.2, -0.6], color: '#f59e0b', size: 0.14 },
  { pos: [-0.8, -1, -0.3], color: '#ec4899', size: 0.13 },
  { pos: [1.2, -0.8, 0.4], color: '#10b981', size: 0.15 },
];

const hub = [0, 0, 0];

function HubSphere() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) {
      ref.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.06);
    }
  });

  return (
    <Float speed={2} floatIntensity={0.2}>
      <mesh ref={ref}>
        <sphereGeometry args={[0.22, 16, 16]} />
        <meshBasicMaterial color="#10b981" wireframe transparent opacity={0.5} />
      </mesh>
    </Float>
  );
}

function NodeMesh({ position, color, size, delay }) {
  const ref = useRef();

  useFrame((state) => {
    if (ref.current) {
      ref.current.position.y = position[1] + Math.sin(state.clock.elapsedTime + delay) * 0.18;
    }
  });

  return (
    <Float speed={1.2} floatIntensity={0.35}>
      <mesh ref={ref} position={position}>
        <boxGeometry args={[size, size, size]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.65} />
      </mesh>
    </Float>
  );
}

function HubConnections() {
  const ref = useRef();
  useFrame((state) => {
    if (ref.current) ref.current.rotation.y = state.clock.elapsedTime * 0.06;
  });

  return (
    <group ref={ref}>
      {nodes.map((node, i) => (
        <Line
          key={i}
          points={[hub, node.pos]}
          color="#10b981"
          transparent
          opacity={0.2}
          lineWidth={1}
        />
      ))}
    </group>
  );
}

function ProjectsSceneInner() {
  return (
    <MouseParallaxGroup intensity={0.3}>
      <ambientLight intensity={0.5} />
      <HubConnections />
      <HubSphere />
      {nodes.map((node, i) => (
        <NodeMesh key={i} position={node.pos} color={node.color} size={node.size} delay={i * 1.2} />
      ))}
    </MouseParallaxGroup>
  );
}

const ProjectsScene = () => {
  const enabled = use3DEnabled();
  if (!enabled) return null;

  return (
    <SceneCanvas className="opacity-55 h-80 -top-12">
      <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }} gl={{ alpha: true, antialias: true }} dpr={[1, 1.25]}>
        <ProjectsSceneInner />
      </Canvas>
    </SceneCanvas>
  );
};

export default ProjectsScene;
