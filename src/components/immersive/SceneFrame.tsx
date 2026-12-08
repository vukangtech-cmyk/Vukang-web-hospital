import React, { Component, ReactNode, Suspense } from 'react';
import { useCapabilities, useInView } from '../../hooks/useCapabilities';

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() {
    return { failed: true };
  }
  componentDidCatch(err: unknown) {
    console.warn('[3D] scene failed, showing static fallback', err);
  }
  render() {
    return this.state.failed ? this.props.fallback : this.props.children;
  }
}

interface SceneFrameProps {
  /** Static image/SVG shown while loading, when WebGL is missing, on low-power devices, or reduced motion. */
  fallback: ReactNode;
  className?: string;
  /** Receives `active` (in view) so scenes can pause their render loop off-screen. */
  children: (active: boolean) => ReactNode;
  label: string;
}

/**
 * Lazy-mounts a 3D scene only when (a) it scrolls near the viewport and
 * (b) the device can handle it. Otherwise renders the static fallback.
 */
export default function SceneFrame({ fallback, className = '', children, label }: SceneFrameProps) {
  const caps = useCapabilities();
  const { ref, seen, visible } = useInView<HTMLDivElement>('250px');
  const show3D = caps.allow3D && seen;

  return (
    <div ref={ref} className={className} role="img" aria-label={label} style={{ touchAction: 'pan-y' }}>
      <div className="absolute inset-0">{fallback}</div>
      {show3D && (
        <div className="absolute inset-0">
          <SceneBoundary fallback={null}>
            <Suspense fallback={null}>{children(visible)}</Suspense>
          </SceneBoundary>
        </div>
      )}
    </div>
  );
}
