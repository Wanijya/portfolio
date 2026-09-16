import { Suspense, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { MeshWobbleMaterial } from '@react-three/drei';
import * as THREE from 'three';
import useMediaQuery from '../../hooks/useMediaQuery';

function Orbiter({ radius, speed, tilt, color, size = 0.08 }) {
  const ref = useRef();
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed;
    ref.current.position.set(Math.cos(t) * radius, Math.sin(t) * radius * Math.sin(tilt), Math.sin(t) * radius * Math.cos(tilt));
  });
  return (
    <mesh ref={ref}>
      <sphereGeometry args={[size, 16, 16]} />
      <meshStandardMaterial color={color} emissive={color} emissiveIntensity={0.8} />
    </mesh>
  );
}

function Core({ progress }) {
  const group = useRef();
  const shell = useRef();
  useFrame((state, delta) => {
    group.current.rotation.y += delta * 0.15;
    const target = (progress?.current ?? 0) * Math.PI * 2;
    group.current.rotation.x = THREE.MathUtils.lerp(group.current.rotation.x, target, 0.06);
    shell.current.rotation.z -= delta * 0.08;
  });

  return (
    <group ref={group}>
      <mesh ref={shell}>
        <icosahedronGeometry args={[1.5, 1]} />
        <meshBasicMaterial color="#c8f31d" wireframe transparent opacity={0.28} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[0.9, 0]} />
        <MeshWobbleMaterial color="#7c5cff" factor={0.35} speed={1.4} roughness={0.2} metalness={0.8} />
      </mesh>
      <Orbiter radius={1.9} speed={0.6} tilt={0.4} color="#c8f31d" />
      <Orbiter radius={2.2} speed={-0.45} tilt={1.1} color="#ff6b9d" size={0.06} />
      <Orbiter radius={1.7} speed={0.9} tilt={2.2} color="#0ea5e9" size={0.05} />
    </group>
  );
}

export default function SkillsScene({ progress }) {
  const isMobile = useMediaQuery('(max-width: 900px)');
  return (
    <Canvas
      dpr={[1, isMobile ? 1.2 : 1.6]}
      camera={{ position: [0, 0, 6], fov: 40 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
    >
      <ambientLight intensity={0.5} />
      <directionalLight position={[4, 6, 4]} intensity={1.4} />
      <pointLight position={[-4, -3, 2]} intensity={6} color="#c8f31d" />
      <Suspense fallback={null}>
        <Core progress={progress} />
      </Suspense>
    </Canvas>
  );
}
