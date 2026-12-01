import { useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import { NTPU_DEMO_CONFIG } from './ntpu-demo.config';

export function NTPUScene({ shadows = false }: { shadows?: boolean }) {
  const { scene } = useGLTF(NTPU_DEMO_CONFIG.scene.modelPath);

  const clonedScene = useMemo(() => {
    const clone = scene.clone(true);

    clone.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = shadows;
        object.receiveShadow = shadows;
      }
    });

    return clone;
  }, [scene, shadows]);

  return (
    <group
      position={NTPU_DEMO_CONFIG.scene.position}
      rotation={NTPU_DEMO_CONFIG.scene.rotation}
      scale={NTPU_DEMO_CONFIG.scene.scale}
    >
      <primitive object={clonedScene} />
    </group>
  );
}
