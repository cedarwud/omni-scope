type Vector3Tuple = [number, number, number];

const ntpuSceneUrl = new URL('./assets/NTPU.glb', import.meta.url).href;
const uavModelUrl = new URL('./assets/uav.glb', import.meta.url).href;

export const NTPU_DEMO_CONFIG = {
  scene: {
    modelPath: ntpuSceneUrl,
    position: [0, 0, 0] as Vector3Tuple,
    rotation: [0, 0, 0] as Vector3Tuple,
    scale: 1,
  },
  uav: {
    modelPath: uavModelUrl,
    position: [0, 10, 0] as Vector3Tuple,
    scale: 10,
  },
  camera: {
    initialPosition: [0, 400, 500] as Vector3Tuple,
    fov: 60,
    near: 0.1,
    far: 10000,
  },
};
