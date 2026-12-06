import { useEffect, useState } from 'react';
import { useThree } from '@react-three/fiber';
import * as THREE from 'three';

export interface StudioPanel {
  color: string;
  intensity: number;
  position: [number, number, number];
  rotation?: [number, number, number];
  scale: [number, number, number];
}

/**
 * Builds a small PMREM studio environment from emissive panels. This replaces
 * drei's `Environment` + `Lightformer` pair, keeping the same lighting look
 * without shipping the large `three-stdlib` environment bundle.
 */
export default function StudioEnvironment({ panels }: { panels: StudioPanel[] }) {
  const gl = useThree((state) => state.gl);
  const [texture, setTexture] = useState<THREE.Texture | null>(null);

  useEffect(() => {
    const pmrem = new THREE.PMREMGenerator(gl);
    pmrem.compileEquirectangularShader();

    const scene = new THREE.Scene();
    const geometry = new THREE.PlaneGeometry(1, 1);
    const materials: THREE.MeshBasicMaterial[] = [];

    for (const panel of panels) {
      const material = new THREE.MeshBasicMaterial({
        color: new THREE.Color(panel.color).multiplyScalar(panel.intensity),
        side: THREE.DoubleSide,
      });
      const mesh = new THREE.Mesh(geometry, material);
      mesh.position.set(...panel.position);
      if (panel.rotation) mesh.rotation.set(...panel.rotation);
      mesh.scale.set(...panel.scale);
      scene.add(mesh);
      materials.push(material);
    }

    const target = pmrem.fromScene(scene, 0.04);

    // The first render is synchronous, so the texture is ready on this tick.
    setTexture(target.texture);

    return () => {
      setTexture(null);
      target.texture.dispose();
      target.dispose();
      geometry.dispose();
      materials.forEach((material) => material.dispose());
      pmrem.dispose();
    };
  }, [gl, panels]);

  return texture ? <primitive object={texture} attach="environment" /> : null;
}
