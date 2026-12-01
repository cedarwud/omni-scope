import { lazy, Suspense } from 'react';
import { PrimitiveDemo } from '@/demo/PrimitiveDemo';

const NTPUDemo = lazy(() => import('@/demo/NTPUDemo').then(module => ({
  default: module.NTPUDemo,
})));

export function App() {
  const query = new URLSearchParams(window.location.search);
  if (query.get('demo') === 'ntpu') {
    return (
      <Suspense fallback={<div className="scene-status" role="status">Loading NTPU demo…</div>}>
        <NTPUDemo showUav={query.get('uav') === '1'} />
      </Suspense>
    );
  }
  return <PrimitiveDemo />;
}
