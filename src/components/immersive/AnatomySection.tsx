import React, { lazy, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Baby, Brain, HeartPulse, Stethoscope, Wind } from 'lucide-react';
import SceneFrame from './SceneFrame';
import { AnatomyFallback, ORGAN_COLOR } from './Fallbacks';
import type { SpecialtyId } from './AnatomyScene';

const AnatomyScene = lazy(() => import('./AnatomyScene'));

const SPECIALTIES: { id: SpecialtyId; label: string; icon: typeof Brain; area: string; blurb: string }[] = [
  { id: 'cardiology', label: 'Cardiology', icon: HeartPulse, area: 'Moyo na mishipa ya damu',
    blurb: 'Utaalamu unaohusu moyo na mfumo wa mzunguko wa damu, ikiwemo tathmini na ufuatiliaji wa shinikizo la damu.' },
  { id: 'neurology', label: 'Neurology', icon: Brain, area: 'Ubongo na mfumo wa fahamu',
    blurb: 'Utaalamu unaohusu ubongo, uti wa mgongo na neva, kama maumivu ya kichwa yanayoendelea au kizunguzungu.' },
  { id: 'pulmonology', label: 'Pulmonology', icon: Wind, area: 'Mapafu na upumuaji',
    blurb: 'Utaalamu wa mfumo wa upumuaji, ikiwemo kikohozi cha muda mrefu na matatizo ya kupumua.' },
  { id: 'pediatrics', label: 'Pediatrics', icon: Baby, area: 'Afya ya watoto',
    blurb: 'Huduma za afya kwa watoto na vijana, kuanzia ukuaji hadi magonjwa ya kawaida ya utotoni.' },
  { id: 'general', label: 'General Medicine', icon: Stethoscope, area: 'Mwili mzima',
    blurb: 'Hatua ya kwanza kwa dalili za jumla, tathmini ya awali na rufaa kwa wataalamu inapohitajika.' },
];

export default function AnatomySection({ onBook }: { onBook: () => void }) {
  const [active, setActive] = useState<SpecialtyId>('cardiology');
  const cur = SPECIALTIES.find((s) => s.id === active)!;

  return (
    <section id="utaalamu" className="bg-gradient-to-b from-mist to-white py-20 sm:py-28" aria-labelledby="anat-title">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 sm:px-6 lg:grid-cols-2 lg:px-8">
        <div className="relative mx-auto aspect-[3/4] w-full max-w-md overflow-hidden rounded-3xl bg-white shadow-xl shadow-navy/10">
          <SceneFrame className="absolute inset-0" label={`Mchoro wa mwili wenye ${cur.area} umeangaziwa`} fallback={<AnatomyFallback active={active} />}>
            {(running) => <AnatomyScene active={active} running={running} />}
          </SceneFrame>
          <p className="absolute bottom-2 left-2 right-2 rounded-md bg-white/85 px-2 py-1 text-center text-[11px] font-medium text-slate-600">
            Mchoro uliorahisishwa kwa kielimu — si mchoro wa kitabibu.
          </p>
        </div>

        <div>
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-surgical">Utaalamu</p>
          <h2 id="anat-title" className="font-display mt-2 text-3xl font-semibold text-navy sm:text-5xl">Chagua eneo, tuangazie mwili.</h2>
          <div className="mt-6 flex flex-wrap gap-2" role="tablist" aria-label="Utaalamu wa kitabibu">
            {SPECIALTIES.map((s) => (
              <button
                key={s.id}
                role="tab"
                aria-selected={s.id === active}
                onClick={() => setActive(s.id)}
                className={`inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-semibold transition-all duration-500 ease-vukang ${
                  s.id === active ? 'border-transparent text-white shadow-md' : 'border-slate-200 bg-white text-slate-600 hover:border-slate-300'
                }`}
                style={s.id === active ? { backgroundColor: ORGAN_COLOR[s.id] } : undefined}
              >
                <s.icon className="h-4 w-4" aria-hidden="true" />
                {s.label}
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={cur.id}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="glass-light mt-6 rounded-2xl p-6"
              aria-live="polite"
            >
              <h3 className="text-xl font-bold text-navy">{cur.label}</h3>
              <p className="text-sm font-semibold text-surgical">{cur.area}</p>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">{cur.blurb}</p>
              <p className="mt-3 text-xs text-slate-500">
                Huduma mahususi zinazopatikana, madaktari na saa za kliniki vitathibitishwa na hospitali. Hakuna takwimu za matokeo ya matibabu zinazodaiwa hapa.
              </p>
              <button onClick={onBook} className="mt-4 rounded-xl bg-surgical px-5 py-2.5 text-sm font-bold text-white transition-transform duration-500 ease-vukang hover:-translate-y-0.5">
                Weka miadi
              </button>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
