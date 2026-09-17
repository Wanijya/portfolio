import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial } from '@react-three/drei';
import * as THREE from 'three';
import useMediaQuery from '../../hooks/useMediaQuery';

function Orb({ isMobile }) {
  const mesh = useRef();
  useFrame((state, delta) => {
    const m = mesh.current;
    m.rotation.x += delta * 0.12;
    m.rotation.y += delta * 0.18;
    m.position.x = THREE.MathUtils.lerp(m.position.x, state.pointer.x * 0.6, 0.04);
    m.position.y = THREE.MathUtils.lerp(m.position.y, state.pointer.y * 0.4, 0.04);
  });
  return (
    <Float speed={isMobile ? 1.1 : 1.4} rotationIntensity={isMobile ? 0.35 : 0.5} floatIntensity={isMobile ? 0.9 : 1.2}>
      <mesh ref={mesh} scale={1.55}>
        <icosahedronGeometry args={[1, isMobile ? 20 : 48]} />
        <MeshDistortMaterial
          color="#7c5cff"
          emissive="#2a1a6e"
          emissiveIntensity={0.35}
          roughness={0.18}
          metalness={0.65}
          distort={isMobile ? 0.28 : 0.42}
          speed={isMobile ? 1.5 : 2}
        />
      </mesh>
    </Float>
  );
}

function Ring() {
  const ref = useRef();
  useFrame((state, delta) => {
    ref.current.rotation.z += delta * 0.1;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, 1.2 + state.pointer.y * 0.3, 0.05);
  });
  return (
    <mesh ref={ref} rotation={[1.2, 0.2, 0]} scale={2.7}>
      <torusGeometry args={[1, 0.004, 8, 160]} />
      <meshBasicMaterial color="#c8f31d" transparent opacity={0.7} />
    </mesh>
  );
}

function Particles({ count = 700 }) {
  const ref = useRef();
  const positions = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i += 1) {
      arr[i * 3] = (Math.random() - 0.5) * 16;
      arr[i * 3 + 1] = (Math.random() - 0.5) * 10;
      arr[i * 3 + 2] = (Math.random() - 0.5) * 8 - 1;
    }
    return arr;
  }, [count]);

  useFrame((state, delta) => {
    ref.current.rotation.y += delta * 0.025;
    ref.current.rotation.x = THREE.MathUtils.lerp(ref.current.rotation.x, state.pointer.y * 0.08, 0.05);
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" array={positions} count={count} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial size={0.025} color="#f2f1ee" transparent opacity={0.55} sizeAttenuation depthWrite={false} />
    </points>
  );
}

export default function HeroScene() {
  const isMobile = useMediaQuery('(max-width: 900px)');

  return (
    <Canvas
      dpr={isMobile ? 1 : [1, 1.6]}
      camera={{ position: [0, 0, 5.5], fov: 42 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      style={{ position: 'absolute', inset: 0 }}
    >
      <ambientLight intensity={0.45} />
      <directionalLight position={[5, 5, 5]} intensity={1.6} />
      <pointLight position={[-4, -2, 3]} intensity={isMobile ? 5 : 8} color="#c8f31d" />
      {!isMobile && (
        <pointLight position={[3, -3, -2]} intensity={6} color="#ff6b9d" />
      )}
      <Suspense fallback={null}>
        <group position={[isMobile ? 0 : 1.4, isMobile ? 0.8 : 0, 0]} scale={isMobile ? 0.7 : 1}>
          <Orb isMobile={isMobile} />
          <Ring />
        </group>
        <Particles count={isMobile ? 150 : 700} />
      </Suspense>
    </Canvas>
  );
}
