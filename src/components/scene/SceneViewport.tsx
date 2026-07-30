import { Suspense, type ReactNode } from 'react';
import { Html } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { ACESFilmicToneMapping } from 'three';

interface SceneViewportProps {
  children: ReactNode;
  shadows?: boolean;
}

function SceneLoader() {
  return (
    <Html center>
      <div className="scene-loader" role="status" aria-live="polite">
        Loading 3D scene…
      </div>
    </Html>
  );
}

export function SceneViewport({
  children,
  shadows = false,
}: SceneViewportProps) {
  return (
    <div className="scene-viewport">
      <Canvas
        shadows={shadows}
        gl={{
          alpha: true,
          antialias: true,
          powerPreference: 'high-performance',
          toneMapping: ACESFilmicToneMapping,
          toneMappingExposure: 1.2,
        }}
      >
        <Suspense fallback={<SceneLoader />}>{children}</Suspense>
      </Canvas>
    </div>
  );
}
