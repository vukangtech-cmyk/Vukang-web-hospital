import React, { lazy, useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import SceneFrame from './SceneFrame';
import { TechFallback } from './Fallbacks';
import { useCapabilities } from '../../hooks/useCapabilities';

gsap.registerPlugin(ScrollTrigger);
const TechScene = lazy(() => import('./TechScene'));

export default function TechSection() {
  const caps = useCapabilities();
  const wrap = useRef<HTMLDivElement>(null);
  const progress = useRef(0);

  useEffect(() => {
    if (!caps.allow3D || !wrap.current) return;
    const st = ScrollTrigger.create({
      trigger: wrap.current,
      start: 'top top',
      end: 'bottom bottom',
      scrub: true,
      onUpdate: (self) => {
        progress.current = self.progress;
      },
    });
    return () => st.kill();
  }, [caps.allow3D]);

  return (
    <section id="teknolojia" aria-labelledby="tech-title" className="bg-navy text-white">
      {/* Tall wrapper = scroll distance; the sticky child stays on screen while the camera orbits. */}
      <div ref={wrap} className={caps.allow3D ? 'relative h-[220vh]' : 'relative'}>
        <div className={caps.allow3D ? 'sticky top-0 h-screen' : 'relative'}>
          <SceneFrame className={caps.allow3D ? 'absolute inset-0' : 'relative h-[50vh]'} label="Mchoro wa 3D wa chumba cha uchunguzi chenye mashine ya skani" fallback={<TechFallback />}>
            {(active) => <TechScene progress={progress} active={active} />}
          </SceneFrame>
          <div className={`${caps.allow3D ? 'absolute inset-x-0 bottom-0' : 'relative'} z-10 mx-auto max-w-7xl px-4 pb-10 pt-8 sm:px-6 lg:px-8`}>
            <div className="glass max-w-xl rounded-2xl bg-navy/75 p-6">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-cyan-soft">Teknolojia ya tiba</p>
              <h2 id="tech-title" className="font-display mt-2 text-3xl font-semibold sm:text-4xl">Uchunguzi wa kisasa, uliofafanuliwa wazi.</h2>
              <p className="mt-3 text-sm leading-relaxed text-white/80">
                Mandhari hii ya 3D ni <strong>kielelezo cha kuonyesha dhana</strong> ya mazingira ya uchunguzi. Haionyeshi vifaa
                halisi, chapa wala huduma zilizopo hospitalini. Orodha rasmi ya vipimo vinavyopatikana itawekwa baada ya hospitali kuthibitisha.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
