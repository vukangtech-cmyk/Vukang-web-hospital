import React, { lazy } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowRight, Calendar } from 'lucide-react';
import SceneFrame from './SceneFrame';
import { CampusFallback } from './Fallbacks';

const HospitalCampusScene = lazy(() => import('./HospitalCampusScene'));
const EASE = [0.22, 1, 0.36, 1] as const;

export default function Hero({ onExplore, onBook }: { onExplore: () => void; onBook: () => void }) {
  const reduce = useReducedMotion();
  const fade = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section className="relative isolate min-h-[88vh] overflow-hidden bg-navy text-white" aria-labelledby="hero-title">
      <SceneFrame className="absolute inset-0" label="Mchoro wa 3D wa jengo la hospitali lenye kioo na mimea" fallback={<CampusFallback />}>
        {(active) => <HospitalCampusScene active={active} />}
      </SceneFrame>
      <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/55 to-transparent pointer-events-none" />

      <div className="relative z-10 mx-auto flex min-h-[88vh] max-w-7xl flex-col justify-end px-4 pb-14 pt-32 sm:px-6 lg:px-8 lg:pb-20">
        <motion.p {...fade(0.05)} className="mb-4 inline-flex w-fit items-center gap-2 rounded-full glass bg-navy/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.18em] text-cyan-soft">
          Vukang Hospital · Toleo la mfano
        </motion.p>
        <motion.h1 {...fade(0.12)} id="hero-title" className="font-display max-w-3xl text-4xl font-semibold leading-[1.05] sm:text-6xl lg:text-7xl">
          Precision Medicine. <span className="text-cyan-soft">Human-Centered Care.</span>
        </motion.h1>
        <motion.p {...fade(0.22)} className="mt-5 max-w-xl text-base leading-relaxed text-white/80 sm:text-lg">
          Discover a modern healthcare experience built around patients, innovation, and compassionate care.
        </motion.p>
        <motion.div {...fade(0.32)} className="mt-8 flex flex-wrap gap-3">
          <button onClick={onExplore} className="group inline-flex items-center gap-2 rounded-xl bg-cyan-soft px-6 py-3.5 text-sm font-bold text-navy transition-transform duration-500 ease-vukang hover:-translate-y-0.5">
            Explore Our Hospital
            <ArrowRight className="h-4 w-4 transition-transform duration-500 ease-vukang group-hover:translate-x-1" />
          </button>
          <button onClick={onBook} className="inline-flex items-center gap-2 rounded-xl glass px-6 py-3.5 text-sm font-bold text-white transition-transform duration-500 ease-vukang hover:-translate-y-0.5">
            <Calendar className="h-4 w-4" />
            Book an Appointment
          </button>
        </motion.div>
        <p className="mt-6 max-w-xl text-xs text-white/55">
          Mchoro wa 3D ni kielelezo cha kubuni, si picha au mfano halisi wa majengo ya hospitali.
        </p>
      </div>
    </section>
  );
}
