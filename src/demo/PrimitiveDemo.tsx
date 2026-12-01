import { OrbitControls } from '@react-three/drei';
import { SceneViewport } from '@/components/scene/SceneViewport';

const CAMERA = { position: [5, 3.5, 6] as [number, number, number], fov: 48, near: 0.1, far: 200 };

export function PrimitiveDemo() {
  return (
    <SceneViewport camera={CAMERA} frameloop="demand" label="Omni Scope starter scene">
      <color attach="background" args={['#10151f']} />
      <ambientLight intensity={0.8} />
      <directionalLight position={[4, 6, 3]} intensity={2} />
      <gridHelper args={[20, 20, '#41526b', '#243242']} />
      <mesh position={[0, 0.8, 0]} rotation={[0, 0.35, 0]}>
        <boxGeometry args={[1.6, 1.6, 1.6]} />
        <meshStandardMaterial color="#6de7ff" roughness={0.38} />
      </mesh>
      <OrbitControls enableDamping={false} minDistance={2} maxDistance={30}
        maxPolarAngle={Math.PI / 2} target={[0, 0.65, 0]} />
    </SceneViewport>
  );
}
