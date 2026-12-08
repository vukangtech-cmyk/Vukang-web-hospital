import { useEffect, useState } from 'react';

export interface Capabilities {
  webgl: boolean;
  reducedMotion: boolean;
  lowPower: boolean;
  /** true when we should render the full interactive 3D scene */
  allow3D: boolean;
}

function detect(): Capabilities {
  if (typeof window === 'undefined') {
    return { webgl: false, reducedMotion: false, lowPower: false, allow3D: false };
  }
  let webgl = false;
  try {
    const c = document.createElement('canvas');
    webgl = !!(c.getContext('webgl2') || c.getContext('webgl'));
  } catch {
    webgl = false;
  }
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const nav = navigator as Navigator & {
    deviceMemory?: number;
    connection?: { saveData?: boolean };
  };
  const lowPower =
    (nav.deviceMemory !== undefined && nav.deviceMemory <= 2) ||
    (navigator.hardwareConcurrency !== undefined && navigator.hardwareConcurrency <= 2) ||
    nav.connection?.saveData === true;
  // QA override: add ?3d=on to force the full scene (still requires WebGL), ?3d=off to force the static fallback.
  const flag = new URLSearchParams(window.location.search).get('3d');
  const forceOn = flag === 'on' && webgl;
  const forceOff = flag === 'off';
  return {
    webgl,
    reducedMotion,
    lowPower,
    allow3D: forceOff ? false : forceOn || (webgl && !reducedMotion && !lowPower),
  };
}

/** Detects WebGL, reduced-motion and low-power hints (runs once on mount). */
export function useCapabilities(): Capabilities {
  const [caps, setCaps] = useState<Capabilities>({
    webgl: false,
    reducedMotion: false,
    lowPower: false,
    allow3D: false,
  });
  useEffect(() => {
    setCaps(detect());
  }, []);
  return caps;
}

/** True once the element has entered the viewport (used to lazy-mount 3D). */
export function useInView<T extends Element>(rootMargin = '200px') {
  const [node, setNode] = useState<T | null>(null);
  const [seen, setSeen] = useState(false);
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    if (!node) return;
    const io = new IntersectionObserver(
      ([e]) => {
        setVisible(e.isIntersecting);
        if (e.isIntersecting) setSeen(true);
      },
      { rootMargin }
    );
    io.observe(node);
    return () => io.disconnect();
  }, [node, rootMargin]);
  return { ref: setNode, seen, visible };
}
