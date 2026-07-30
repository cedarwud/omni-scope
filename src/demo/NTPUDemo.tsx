import { OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { SceneViewport } from '@/components/scene/SceneViewport';
import { NTPUScene } from './NTPUScene';
import { Starfield } from './Starfield';
import { UAV } from './UAV';
import { NTPU_DEMO_CONFIG } from './ntpu-demo.config';
import './ntpu-demo.css';

export function NTPUDemo() {
  const { camera, uav } = NTPU_DEMO_CONFIG;

  return (
    <main className="ntpu-demo">
      <Starfield starCount={180} />

      <SceneViewport shadows>
        <PerspectiveCamera
          makeDefault
          position={camera.initialPosition}
          fov={camera.fov}
          near={camera.near}
          far={camera.far}
        />

        <OrbitControls
          enableDamping
          dampingFactor={0.05}
          minDistance={10}
          maxDistance={2000}
          maxPolarAngle={Math.PI / 2}
        />

        <hemisphereLight args={[0xffffff, 0x444444, 1]} />
        <ambientLight intensity={0.2} />
        <directionalLight
          castShadow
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

        <NTPUScene />
        <UAV position={uav.position} scale={uav.scale} />
      </SceneViewport>
    </main>
  );
}
