import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Armchair, BedDouble, DoorOpen, ScanLine, Stethoscope } from 'lucide-react';

const SPACES = [
  { id: 'reception', icon: DoorOpen, title: 'Mapokezi', tint: 'from-[#8BE9E3] to-[#0D4F4B]',
    text: 'Eneo la kukaribisha wagonjwa, kusajili na kuelekeza. (Maelezo ya kielelezo — mpangilio halisi utathibitishwa na hospitali.)' },
  { id: 'waiting', icon: Armchair, title: 'Sehemu ya Kusubiri', tint: 'from-[#bfeae6] to-[#102B46]',
    text: 'Nafasi tulivu yenye mwanga wa asili kwa wagonjwa na wasindikizaji. (Kielelezo.)' },
  { id: 'corridor', icon: Stethoscope, title: 'Korido za Kliniki', tint: 'from-[#0D4F4B] to-[#102B46]',
    text: 'Njia zilizo wazi na alama rahisi za kuelekeza kwenye vyumba vya kliniki. (Kielelezo.)' },
  { id: 'rooms', icon: BedDouble, title: 'Vyumba vya Wagonjwa', tint: 'from-[#e7f6f5] to-[#0D4F4B]',
    text: 'Mpangilio wa chumba unaolenga faraja na faragha. (Kielelezo.)' },
  { id: 'diagnostics', icon: ScanLine, title: 'Mazingira ya Uchunguzi', tint: 'from-[#102B46] to-[#8BE9E3]',
    text: 'Eneo la vipimo na picha za uchunguzi. Huduma halisi zinazopatikana zitaorodheshwa baada ya uthibitisho.' },
];

export default function EnvironmentSection() {
  const [active, setActive] = useState(SPACES[0].id);
  const cur = SPACES.find((s) => s.id === active)!;
  const Icon = cur.icon;

  return (
    <section id="mazingira" className="bg-mist py-20 sm:py-28" aria-labelledby="env-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-surgical">Ndani ya hospitali</p>
        <h2 id="env-title" className="font-display mt-2 max-w-2xl text-3xl font-semibold text-navy sm:text-5xl">
          Kutoka nje hadi ndani, kila hatua imepangwa kwa mgonjwa.
        </h2>

        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <div className="relative overflow-hidden rounded-3xl lg:col-span-8">
            <AnimatePresence mode="wait">
              <motion.div
                key={cur.id}
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
                className={`flex aspect-[16/10] items-end bg-gradient-to-br ${cur.tint} p-6 sm:p-10`}
              >
                <div className="glass max-w-md rounded-2xl p-5 text-white">
                  <Icon className="mb-3 h-6 w-6 text-cyan-soft" aria-hidden="true" />
                  <h3 className="text-xl font-bold">{cur.title}</h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-white/85">{cur.text}</p>
                </div>
              </motion.div>
            </AnimatePresence>
            <p className="absolute right-3 top-3 rounded-md bg-white/85 px-2 py-1 text-[11px] font-semibold text-navy">
              Kielelezo — si picha halisi
            </p>
          </div>

          <ul className="grid gap-3 lg:col-span-4" role="tablist" aria-label="Maeneo ya hospitali">
            {SPACES.map((s) => (
              <li key={s.id}>
                <button
                  role="tab"
                  aria-selected={s.id === active}
                  onClick={() => setActive(s.id)}
                  className={`flex w-full items-center gap-3 rounded-2xl px-4 py-3.5 text-left text-sm font-semibold transition-all duration-500 ease-vukang ${
                    s.id === active ? 'glass-light text-surgical shadow-lg' : 'bg-white/60 text-slate-600 hover:bg-white'
                  }`}
                >
                  <s.icon className="h-5 w-5 shrink-0" aria-hidden="true" />
                  {s.title}
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
