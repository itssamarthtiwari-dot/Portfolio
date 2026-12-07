import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshDistortMaterial, Sparkles } from '@react-three/drei';
import * as THREE from 'three';
import StudioEnvironment, { type StudioPanel } from './StudioEnvironment';

const HERO_PANELS: StudioPanel[] = [
  { intensity: 2.4, position: [0, 5, 0], rotation: [Math.PI / 2, 0, 0], scale: [10, 10, 1], color: '#ffffff' },
  { intensity: 2, position: [-5, 0, -2], rotation: [0, Math.PI / 2, 0], scale: [8, 2, 1], color: '#A8C9FF' },
  { intensity: 1.6, position: [5, 0, 2], rotation: [0, -Math.PI / 2, 0], scale: [8, 2, 1], color: '#3478E5' },
  { intensity: 1, position: [0, -4, 3], rotation: [-Math.PI / 2, 0, 0], scale: [6, 2, 1], color: '#25364D' },
];

/* --- camera drifts with pointer for parallax depth --- */
function CameraRig({ reduced }: { reduced: boolean }) {
  const vec = useMemo(() => new THREE.Vector3(), []);
  useFrame((state, delta) => {
    if (reduced) return;
    const { camera } = state;
    vec.set(state.pointer.x * 0.55, state.pointer.y * 0.4, 6.2);
    camera.position.lerp(vec, 1 - Math.pow(0.001, delta));
    camera.lookAt(0, 0, 0);
  });
  return null;
}

/* --- faceted crystalline core: flat-shaded, high-contrast metal --- */
function Core({ reduced }: { reduced: boolean }) {
  const outer = useRef<THREE.Group>(null);
  const core = useRef<THREE.Mesh>(null);
  const cage = useRef<THREE.LineSegments>(null);

  const cageGeometry = useMemo(() => {
    const geo = new THREE.EdgesGeometry(new THREE.IcosahedronGeometry(1.72, 1), 1);
    return geo;
  }, []);

  useFrame((state, delta) => {
    const t = state.clock.elapsedTime;
    if (core.current) {
      core.current.rotation.y -= delta * 0.16;
      core.current.rotation.x = Math.sin(t * 0.22) * 0.14;
    }
    if (cage.current) {
      cage.current.rotation.y += delta * 0.07;
      cage.current.rotation.x -= delta * 0.03;
      const s = 1 + Math.sin(t * 0.8) * 0.015;
      cage.current.scale.setScalar(s);
    }
    if (outer.current && !reduced) {
      outer.current.rotation.y = THREE.MathUtils.lerp(outer.current.rotation.y, state.pointer.x * 0.3, 0.04);
      outer.current.rotation.x = THREE.MathUtils.lerp(outer.current.rotation.x, state.pointer.y * 0.2, 0.04);
    }
  });

  return (
    <group ref={outer}>
      {/* liquid metal heart */}
      <mesh ref={core}>
        <icosahedronGeometry args={[1.02, 24]} />
        <MeshDistortMaterial
          color="#142943"
          metalness={1}
          roughness={0.08}
          distort={0.28}
          speed={reduced ? 0 : 1.3}
          emissive="#3478E5"
          emissiveIntensity={0.42}
          envMapIntensity={2.2}
        />
      </mesh>

      {/* faceted glass shell */}
      <mesh scale={1.28}>
        <icosahedronGeometry args={[1, 1]} />
        <meshPhysicalMaterial
          color="#E3EEFF"
          metalness={0.45}
          roughness={0.06}
          transparent
          opacity={0.22}
          envMapIntensity={2.6}
          clearcoat={1}
          clearcoatRoughness={0.08}
          flatShading
        />
      </mesh>

      {/* thin edge cage */}
      <lineSegments ref={cage} geometry={cageGeometry}>
        <lineBasicMaterial color="#A8C9FF" transparent opacity={0.42} />
      </lineSegments>

      {/* inner glow halo */}
      <mesh scale={1.05}>
        <sphereGeometry args={[1, 32, 32]} />
        <meshBasicMaterial color="#A8C9FF" transparent opacity={0.08} side={THREE.BackSide} blending={THREE.AdditiveBlending} />
      </mesh>
    </group>
  );
}

/* --- sweeping energy ring with a bright "pulse" bead --- */
function EnergyRing({
  radius,
  tilt,
  color,
  opacity,
  speed,
  offset,
}: {
  radius: number;
  tilt: [number, number, number];
  color: string;
  opacity: number;
  speed: number;
  offset: number;
}) {
  const bead = useRef<THREE.Mesh>(null);
  const glow = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed + offset;
    const x = Math.cos(t) * radius;
    const z = Math.sin(t) * radius;
    if (bead.current) bead.current.position.set(x, 0, z);
    if (glow.current) {
      glow.current.position.set(x, 0, z);
      const s = 1 + Math.sin(state.clock.elapsedTime * 3) * 0.15;
      glow.current.scale.setScalar(s);
    }
  });
  return (
    <group rotation={tilt}>
      <mesh>
        <torusGeometry args={[radius, 0.006, 8, 160]} />
        <meshBasicMaterial color={color} transparent opacity={opacity} />
      </mesh>
      <mesh ref={bead}>
        <sphereGeometry args={[0.045, 12, 12]} />
        <meshBasicMaterial color="#F8FAFC" />
      </mesh>
      <mesh ref={glow}>
        <sphereGeometry args={[0.11, 12, 12]} />
        <meshBasicMaterial color={color} transparent opacity={0.35} blending={THREE.AdditiveBlending} depthWrite={false} />
      </mesh>
    </group>
  );
}

/* --- depth-sorted satellites with additive glow sprites --- */
function Satellite({ index }: { index: number }) {
  const ref = useRef<THREE.Group>(null);
  const radius = 2.05 + index * 0.4;
  const speed = 0.4 - index * 0.09;
  const phase = (index / 3) * Math.PI * 2;
  const inclination = 0.4 + index * 0.25;

  useFrame((state) => {
    if (!ref.current) return;
    const t = state.clock.elapsedTime * speed + phase;
    ref.current.position.set(
      Math.cos(t) * radius,
      Math.sin(t) * inclination,
      Math.sin(t) * radius,
    );
    ref.current.rotation.y += 0.01;
    ref.current.rotation.x += 0.006;
  });

  return (
    <group ref={ref}>
      <mesh>
        <octahedronGeometry args={[index === 1 ? 0.11 : 0.08, 0]} />
        <meshStandardMaterial
          color="#E3EEFF"
          emissive={index === 1 ? '#3478E5' : '#A8C9FF'}
          emissiveIntensity={2.2}
          metalness={0.7}
          roughness={0.25}
        />
      </mesh>
      <mesh scale={2.6}>
        <sphereGeometry args={[0.08, 12, 12]} />
        <meshBasicMaterial
          color={index === 1 ? '#3478E5' : '#A8C9FF'}
          transparent
          opacity={0.14}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </mesh>
    </group>
  );
}

/* --- two-layer particle field for depth --- */
function ParticleField({ count, reduced }: { count: number; reduced: boolean }) {
  const near = useRef<THREE.Points>(null);
  const far = useRef<THREE.Points>(null);

  const { nearPos, farPos } = useMemo(() => {
    const make = (n: number, rMin: number, rMax: number) => {
      const arr = new Float32Array(n * 3);
      for (let i = 0; i < n; i++) {
        const r = rMin + Math.random() * (rMax - rMin);
        const theta = Math.random() * Math.PI * 2;
        const phi = Math.acos(2 * Math.random() - 1);
        arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
        arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.5;
        arr[i * 3 + 2] = r * Math.cos(phi);
      }
      return arr;
    };
    return { nearPos: make(Math.floor(count / 3), 4, 8), farPos: make(count, 8, 16) };
  }, [count]);

  useFrame((state, delta) => {
    if (near.current) near.current.rotation.y += delta * (reduced ? 0 : 0.03);
    if (far.current) far.current.rotation.y += delta * (reduced ? 0 : 0.012);
  });

  return (
    <group>
      <points ref={near}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[nearPos, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#A8C9FF" transparent opacity={0.6} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
      <points ref={far}>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[farPos, 3]} />
        </bufferGeometry>
        <pointsMaterial size={0.03} color="#3478E5" transparent opacity={0.45} sizeAttenuation depthWrite={false} blending={THREE.AdditiveBlending} />
      </points>
    </group>
  );
}

/* --- pointer-driven key light --- */
function MouseLight() {
  const ref = useRef<THREE.PointLight>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.position.x = THREE.MathUtils.lerp(ref.current.position.x, state.pointer.x * 7, 0.05);
    ref.current.position.y = THREE.MathUtils.lerp(ref.current.position.y, state.pointer.y * 5, 0.05);
  });
  return <pointLight ref={ref} position={[0, 0, 6]} intensity={45} color="#A8C9FF" distance={26} decay={1.6} />;
}

export default function HeroScene({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => setActive(entry.isIntersecting),
      { rootMargin: '180px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas
        frameloop={reducedMotion ? 'demand' : active ? 'always' : 'never'}
        camera={{ position: [0, 0, 6.2], fov: 42 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
        style={{ background: 'transparent' }}
      >
      <ambientLight intensity={0.24} />
      <spotLight position={[6, 8, 5]} angle={0.5} penumbra={1} intensity={160} color="#F8FAFC" />
      <directionalLight position={[-7, -4, -5]} intensity={1.1} color="#3478E5" />
      <MouseLight />

      <Float speed={reducedMotion ? 0 : 1.2} rotationIntensity={reducedMotion ? 0 : 0.25} floatIntensity={reducedMotion ? 0 : 0.55}>
        <Core reduced={reducedMotion} />
        <EnergyRing radius={2.1} tilt={[Math.PI / 2.35, 0.15, 0]} color="#A8C9FF" opacity={0.55} speed={0.5} offset={0} />
        <EnergyRing radius={2.55} tilt={[Math.PI / 1.75, -0.4, 0.35]} color="#3478E5" opacity={0.38} speed={-0.32} offset={2.1} />
        {[0, 1, 2].map((i) => (
          <Satellite key={i} index={i} />
        ))}
      </Float>

      <ParticleField count={reducedMotion ? 200 : 620} reduced={reducedMotion} />
      {reducedMotion ? null : <Sparkles count={40} scale={[10, 6, 6]} size={2.2} speed={0.25} color="#9DC6FF" opacity={0.5} />}

      <StudioEnvironment panels={HERO_PANELS} />

      <CameraRig reduced={reducedMotion} />
      </Canvas>
    </div>
  );
}
