import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import { usePrefersReducedMotion } from '@/lib/hooks';
import StudioEnvironment, { type StudioPanel } from './StudioEnvironment';

const ABOUT_PANELS: StudioPanel[] = [
  { intensity: 1.7, position: [0, 5, 0], rotation: [Math.PI / 2, 0, 0], scale: [10, 10, 1], color: '#ffffff' },
  { intensity: 1.7, position: [-5, 0, -2], rotation: [0, Math.PI / 2, 0], scale: [8, 2, 1], color: '#2563EB' },
  { intensity: 1.4, position: [5, 0, 2], rotation: [0, -Math.PI / 2, 0], scale: [8, 2, 1], color: '#16B8A6' },
  { intensity: 0.8, position: [0, -4, 3], rotation: [-Math.PI / 2, 0, 0], scale: [6, 2, 1], color: '#123B68' },
  { intensity: 1.7, position: [0, 1, 7], scale: [9, 6, 1], color: '#DFEAFF' },
];

const EDGES = new THREE.EdgesGeometry(new THREE.BoxGeometry(1, 1, 1));

function LetterBlock({ position, color, emissive }: { position: [number, number, number]; color: string; emissive?: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x += delta * 0.22;
      ref.current.rotation.y += delta * 0.16;
      const s = 1 + Math.sin(state.clock.elapsedTime * 1.1 + position[0] * 2) * 0.045;
      ref.current.scale.setScalar(s);
    }
  });
  return (
    <mesh ref={ref} position={position}>
      <boxGeometry args={[1, 1, 1]} />
      <meshPhysicalMaterial
        color={color}
        metalness={0.55}
        roughness={0.24}
        clearcoat={1}
        clearcoatRoughness={0.16}
        envMapIntensity={2.4}
        {...(emissive ? { emissive, emissiveIntensity: 0.32 } : {})}
      />
      <lineSegments geometry={EDGES}>
        <lineBasicMaterial color="#7FB3FF" transparent opacity={0.18} />
      </lineSegments>
    </mesh>
  );
}

function Tower() {
  return (
    <group>
      <LetterBlock position={[0, -1.4, 0]} color="#123B68" />
      <LetterBlock position={[0, -0.2, 0]} color="#1D4ED8" />
      <LetterBlock position={[0, 1, 0]} color="#5B9BFF" />
      <LetterBlock position={[0, 2.1, 0]} color="#B9D8FF" emissive="#2563EB" />
      <LetterBlock position={[1.7, -0.9, -0.6]} color="#2563EB" />
      <LetterBlock position={[1.7, 0.3, -0.6]} color="#5B9BFF" />
      <LetterBlock position={[-1.7, -0.6, -0.4]} color="#0E7C74" />
      <LetterBlock position={[-1.7, 0.6, -0.4]} color="#16B8A6" emissive="#087F78" />
    </group>
  );
}

function Orbit() {
  const ref = useRef<THREE.Group>(null);
  useFrame((_, delta) => {
    if (ref.current) ref.current.rotation.y += delta * 0.28;
  });
  return (
    <group ref={ref} rotation={[0.35, 0, 0]}>
      <mesh>
        <torusGeometry args={[3, 0.007, 8, 140]} />
        <meshBasicMaterial color="#5B9BFF" transparent opacity={0.55} />
      </mesh>
      <mesh position={[3, 0, 0]}>
        <sphereGeometry args={[0.07, 16, 16]} />
        <meshStandardMaterial color="#DFFAF5" emissive="#16B8A6" emissiveIntensity={2.6} />
      </mesh>
      <mesh position={[3, 0, 0]} scale={3}>
        <sphereGeometry args={[0.07, 12, 12]} />
        <meshBasicMaterial color="#16B8A6" transparent opacity={0.16} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

function CameraRig({ reduced }: { reduced: boolean }) {
  useFrame((state, delta) => {
    if (reduced) return;
    const { camera } = state;
    const ease = 1 - Math.pow(0.0015, delta);
    camera.position.x = THREE.MathUtils.lerp(camera.position.x, state.pointer.x * 0.55, ease);
    camera.position.y = THREE.MathUtils.lerp(camera.position.y, 0.7 + state.pointer.y * 0.35, ease);
    camera.lookAt(0, 0.35, 0);
  });
  return null;
}

export default function AboutScene() {
  const reduced = usePrefersReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: '160px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas frameloop={reduced ? 'demand' : active ? 'always' : 'never'} camera={{ position: [0, 0.7, 8.6], fov: 40 }} dpr={[1, 1.75]} gl={{ antialias: true, alpha: true }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.38} />
        <spotLight position={[4, 7, 5]} angle={0.6} penumbra={1} intensity={95} color="#EAF3FF" />
        <pointLight position={[-4, -2, 3]} intensity={24} color="#16B8A6" distance={16} />
        <pointLight position={[0, 1.5, 6]} intensity={34} color="#DFEAFF" distance={22} decay={1.5} />
        <Float speed={1.15} rotationIntensity={0.28} floatIntensity={0.5}>
          <Tower />
        </Float>
        <Orbit />
        <StudioEnvironment panels={ABOUT_PANELS} />
        <CameraRig reduced={reduced} />
      </Canvas>
    </div>
  );
}
