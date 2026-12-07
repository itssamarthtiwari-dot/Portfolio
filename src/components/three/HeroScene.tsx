import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function buildNetwork() {
  let seed = 9137;
  const random = () => { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; };
  const lobes = [
    [-0.66, 0.2, 0.02, 0.72, 0.55, 0.62],
    [0.48, 0.34, -0.04, 0.68, 0.76, 0.56],
    [-0.12, -0.48, 0.1, 0.7, 0.55, 0.6],
    [0.65, -0.34, 0.04, 0.52, 0.58, 0.52],
  ];
  const nodes: THREE.Vector3[] = [];
  for (let i = 0; i < 210; i++) {
    const l = lobes[Math.floor(random() * lobes.length)];
    const v = new THREE.Vector3((random() * 2 - 1) * l[3], (random() * 2 - 1) * l[4], (random() * 2 - 1) * l[5]);
    if (v.lengthSq() > 1.1) { i--; continue; }
    v.add(new THREE.Vector3(l[0], l[1], l[2]));
    v.x += Math.sin(v.y * 2.7 + v.z) * 0.12;
    v.y += Math.sin(v.x * 2.1) * 0.09;
    nodes.push(v);
  }
  const pointPositions = new Float32Array(nodes.flatMap(v => [v.x, v.y, v.z]));
  const linePositions: number[] = [];
  nodes.forEach((a, i) => nodes.map((b, j) => ({ j, d: a.distanceTo(b) })).filter(x => x.j > i && x.d < 0.42).sort((a,b) => a.d-b.d).slice(0, 3).forEach(({j}) => {
    linePositions.push(a.x,a.y,a.z,nodes[j].x,nodes[j].y,nodes[j].z);
  }));
  return { pointPositions, linePositions: new Float32Array(linePositions) };
}

function Network({ reduced }: { reduced: boolean }) {
  const group = useRef<THREE.Group>(null);
  const data = useMemo(buildNetwork, []);
  const pointGeometry = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(data.pointPositions, 3)); return g; }, [data]);
  const lineGeometry = useMemo(() => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(data.linePositions, 3)); return g; }, [data]);

  useFrame((state, delta) => {
    if (!group.current || reduced) return;
    const t = state.clock.elapsedTime;
    group.current.rotation.y += delta * 0.095;
    group.current.rotation.x = THREE.MathUtils.damp(group.current.rotation.x, state.pointer.y * 0.13 + Math.sin(t * 0.25) * 0.025, 3, delta);
    group.current.rotation.z = THREE.MathUtils.damp(group.current.rotation.z, -state.pointer.x * 0.07, 3, delta);
    group.current.scale.setScalar(1 + Math.sin(t * 1.15) * 0.012);
  });

  return (
    <group ref={group}>
      <points geometry={pointGeometry}>
        <pointsMaterial color="#C5F36B" size={0.032} sizeAttenuation transparent opacity={0.95} depthWrite={false} />
      </points>
      <lineSegments geometry={lineGeometry}>
        <lineBasicMaterial color="#C5F36B" transparent opacity={0.34} depthWrite={false} />
      </lineSegments>
      {[
        { p: [-0.66, 0.2, 0.02], s: [0.72, 0.55, 0.62] },
        { p: [0.48, 0.34, -0.04], s: [0.68, 0.76, 0.56] },
        { p: [-0.12, -0.48, 0.1], s: [0.7, 0.55, 0.6] },
        { p: [0.65, -0.34, 0.04], s: [0.52, 0.58, 0.52] },
      ].map((lobe, i) => (
        <mesh key={i} position={lobe.p as [number, number, number]} scale={lobe.s as [number, number, number]}>
          <icosahedronGeometry args={[1, 2]} />
          <meshBasicMaterial color="#C5F36B" wireframe transparent opacity={0.13} />
        </mesh>
      ))}
      <mesh rotation={[0.8, 0.2, 0.4]}><torusGeometry args={[1.72, 0.006, 6, 180]} /><meshBasicMaterial color="#C5F36B" transparent opacity={0.42} /></mesh>
      <mesh rotation={[1.35, -0.55, -0.2]}><torusGeometry args={[1.94, 0.005, 6, 180]} /><meshBasicMaterial color="#F4EDE0" transparent opacity={0.18} /></mesh>
      {Array.from({ length: 34 }, (_, i) => {
        const a = i * 2.399;
        const y = Math.sin(i * 1.7) * 1.15;
        const r = 1.48 + (i % 5) * 0.13;
        return <mesh key={i} position={[Math.cos(a) * r, y, Math.sin(a) * r * 0.7]}><sphereGeometry args={[0.014 + (i % 3) * 0.004, 8, 8]} /><meshBasicMaterial color={i % 4 === 0 ? '#F4EDE0' : '#C5F36B'} /></mesh>;
      })}
    </group>
  );
}

export default function HeroScene({ reducedMotion = false }: { reducedMotion?: boolean }) {
  const wrap = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(true);
  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const observer = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), { rootMargin: '120px' });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={wrap} className="h-full w-full">
      <Canvas frameloop={reducedMotion ? 'demand' : active ? 'always' : 'never'} camera={{ position: [0, 0, 5.2], fov: 39 }} dpr={[1, 1.35]} gl={{ antialias: true, alpha: true, powerPreference: 'low-power' }} style={{ background: 'transparent' }}>
        <ambientLight intensity={0.8} />
        <pointLight position={[3, 3, 4]} intensity={22} color="#D8FFA0" distance={10} />
        <pointLight position={[-3, -2, -3]} intensity={12} color="#7FAD3C" distance={9} />
        <Network reduced={reducedMotion} />
      </Canvas>
    </div>
  );
}
