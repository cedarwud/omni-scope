import { Component, Suspense, useEffect, useRef, useState, type CSSProperties, type ReactNode } from 'react';
import { Canvas, type CanvasProps } from '@react-three/fiber';
import { ACESFilmicToneMapping } from 'three';

export interface SceneViewportProps extends Pick<CanvasProps,
  'camera' | 'dpr' | 'frameloop' | 'shadows' | 'gl' | 'onCreated' | 'onPointerMissed'
> {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  label?: string;
  loadingFallback?: ReactNode;
  unavailableFallback?: ReactNode;
  /** Optional consumer cleanup, e.g. clear a failed asset-loader cache. */
  onRetry?: () => void;
}

const DEFAULT_DPR: [number, number] = [1, 1.5];
const DEFAULT_RENDERER = {
  alpha: true,
  antialias: true,
  powerPreference: 'high-performance',
  toneMapping: ACESFilmicToneMapping,
  toneMappingExposure: 1.2,
} as const;

/**
 * R3F 9.4 configures its renderer asynchronously, before its in-scene
 * error boundary exists. Detect unsupported default WebGL2 before mounting
 * Canvas. A supplied renderer/factory owns its own capability checks.
 * Immediately release the temporary context; never retain a second renderer.
 */
function canCreateWebGL2(): boolean {
  let context: WebGL2RenderingContext | null = null;
  try {
    context = document.createElement('canvas').getContext('webgl2');
    return context !== null;
  } catch {
    return false;
  } finally {
    context?.getExtension('WEBGL_lose_context')?.loseContext();
  }
}

function SceneStatus({ children }: { children: ReactNode }) {
  return <div className="scene-status" role="status" aria-live="polite">{children}</div>;
}

/** The React error boundary is outside Canvas so failure UI needs no GPU. */
class SceneErrorBoundary extends Component<{ children: ReactNode; loadingFallback: ReactNode; onRetry?: () => void }, { failed: boolean; attempt: number }> {
  state = { failed: false, attempt: 0 };

  static getDerivedStateFromError() {
    return { failed: true };
  }

  render() {
    if (this.state.failed) {
      return (
        <div className="scene-status" role="alert">
          <span>Unable to render the 3D scene.</span>
          <button type="button" onClick={() => {
            this.props.onRetry?.();
            this.setState(state => ({ failed: false, attempt: state.attempt + 1 }));
          }}>Retry scene</button>
        </div>
      );
    }
    // A retry mounts a new Canvas; it does not try to reuse a failed renderer.
    return <Suspense key={this.state.attempt} fallback={this.props.loadingFallback}>
      {this.props.children}
    </Suspense>;
  }
}

/** Own only the viewport/renderer. Scene content, camera policy and simulation
 * state belong to the consuming application, not this reusable boundary. */
export function SceneViewport({
  children,
  className = '',
  style,
  label = '3D scene',
  camera,
  dpr = DEFAULT_DPR,
  frameloop = 'always',
  shadows = false,
  gl = DEFAULT_RENDERER,
  onCreated,
  onPointerMissed,
  loadingFallback = <SceneStatus>Loading 3D scene…</SceneStatus>,
  unavailableFallback = <SceneStatus>WebGL is unavailable in this browser.</SceneStatus>,
  onRetry,
}: SceneViewportProps) {
  const customRenderer = typeof gl === 'function'
    || (typeof gl === 'object' && gl !== null && ('render' in gl || ('context' in gl && !!gl.context)));
  const checked = useRef<boolean | null>(null);
  const [webglReady, setWebglReady] = useState<boolean | null>(null);
  useEffect(() => {
    if (customRenderer) return;
    if (checked.current === null) checked.current = canCreateWebGL2();
    setWebglReady(checked.current);
  }, [customRenderer]);

  return (
    <section className={`scene-viewport ${className}`.trim()} style={style} aria-label={label}>
      {!customRenderer && webglReady === null ? loadingFallback
        : !customRenderer && webglReady === false ? unavailableFallback
        : (
          <SceneErrorBoundary loadingFallback={loadingFallback} onRetry={onRetry}>
            <Canvas camera={camera} dpr={dpr} frameloop={frameloop}
              shadows={shadows} gl={gl} onCreated={onCreated}
              onPointerMissed={onPointerMissed} fallback={unavailableFallback}>
              {children}
            </Canvas>
          </SceneErrorBoundary>
        )}
    </section>
  );
}
