import { OrbitControls, useGLTF } from '@react-three/drei';
import { SceneViewport } from '@/components/scene/SceneViewport';
import { NTPUScene } from './NTPUScene';
import { Starfield } from './Starfield';
import { UAV } from './UAV';
import { NTPU_DEMO_CONFIG } from './ntpu-demo.config';
import './ntpu-demo.css';

const CAMERA = {
  position: NTPU_DEMO_CONFIG.camera.initialPosition,
  fov: NTPU_DEMO_CONFIG.camera.fov,
  near: NTPU_DEMO_CONFIG.camera.near,
  far: NTPU_DEMO_CONFIG.camera.far,
};

export function NTPUDemo({ showUav = false }: { showUav?: boolean }) {
  const { uav } = NTPU_DEMO_CONFIG;
  return (
    <main className="ntpu-demo">
      <Starfield />
      <SceneViewport camera={CAMERA} frameloop="demand" shadows={showUav} label="NTPU demo"
        onRetry={() => {
          useGLTF.clear(NTPU_DEMO_CONFIG.scene.modelPath);
          if (showUav) useGLTF.clear(uav.modelPath);
        }}>
        <OrbitControls
          enableDamping={false}
          minDistance={10}
          maxDistance={2000}
          maxPolarAngle={Math.PI / 2}
        />
        <hemisphereLight args={[0xffffff, 0x444444, 1]} />
        <ambientLight intensity={0.2} />
        <directionalLight
          castShadow={showUav}
          position={[0, 50, 0]}
          intensity={1.5}
          shadow-mapSize-width={2048}
          shadow-mapSize-height={2048}
          shadow-camera-near={1}
          shadow-camera-far={1000}
          shadow-camera-top={500}
          shadow-camera-bottom={-500}
          shadow-camera-left={-500}
          shadow-camera-right={500}
          shadow-bias={-0.0004}
          shadow-radius={8}
        />
        <NTPUScene shadows={showUav} />
        {showUav && <UAV position={uav.position} scale={uav.scale} />}
      </SceneViewport>
    </main>
  );
}
