import { useEffect, useMemo } from 'react';
import { useGLTF } from '@react-three/drei';
import * as THREE from 'three';
import * as SkeletonUtils from 'three/examples/jsm/utils/SkeletonUtils.js';
import { NTPU_DEMO_CONFIG } from './ntpu-demo.config';

interface UAVProps {
  position: [number, number, number];
  scale: number;
}

export function UAV({ position, scale }: UAVProps) {
  const { scene } = useGLTF(NTPU_DEMO_CONFIG.uav.modelPath);

  const clonedScene = useMemo(() => {
    const clone = SkeletonUtils.clone(scene);

    clone.traverse((object) => {
      if (object instanceof THREE.Mesh) {
        object.castShadow = true;
        object.receiveShadow = true;
      }
    });

    return clone;
  }, [scene]);

  useEffect(() => () => {
    // SkeletonUtils clones skeleton ownership, but geometry/material/texture
    // remain shared by useGLTF's cache. Dispose only instance-owned skeletons.
    const skeletons = new Set<THREE.Skeleton>();
    clonedScene.traverse(object => {
      if (object instanceof THREE.SkinnedMesh) skeletons.add(object.skeleton);
    });
    skeletons.forEach(skeleton => skeleton.dispose());
  }, [clonedScene]);

  return (
    <group position={position} scale={scale}>
      <primitive object={clonedScene} />
      <pointLight
        intensity={0.3}
        distance={50}
        decay={2}
        color="#ffffff"
        position={[0, 2, 0]}
      />
    </group>
  );
}
