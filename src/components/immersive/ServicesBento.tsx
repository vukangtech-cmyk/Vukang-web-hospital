import React from 'react';
import { motion } from 'motion/react';
import { Ambulance, Calendar, FlaskConical, HeartPulse, ScanLine, Stethoscope, UserRound, Users, type LucideIcon } from 'lucide-react';

interface Item { title: string; text: string; icon: LucideIcon; to: string; span: string; tone: string }

const ITEMS: Item[] = [
  { title: 'Emergency Care', text: 'Taarifa za dharura na namna ya kuomba msaada wa haraka.', icon: Ambulance, to: 'wasiliana', span: 'sm:col-span-2 lg:col-span-2 lg:row-span-2', tone: 'bg-navy text-white' },
  { title: 'Outpatient Services', text: 'Kliniki za kuonana na daktari bila kulazwa.', icon: Stethoscope, to: 'huduma', span: '', tone: 'bg-white text-navy' },
  { title: 'Diagnostics', text: 'Uchunguzi wa awali na vipimo vya kitabibu.', icon: HeartPulse, to: 'huduma', span: '', tone: 'bg-white text-navy' },
  { title: 'Laboratory', text: 'Vipimo vya maabara kusaidia utambuzi.', icon: FlaskConical, to: 'huduma', span: '', tone: 'bg-white text-navy' },
  { title: 'Radiology', text: 'Picha za uchunguzi wa ndani ya mwili.', icon: ScanLine, to: 'huduma', span: '', tone: 'bg-white text-navy' },
  { title: 'Specialist Consultations', text: 'Wasiliana na madaktari bingwa kwa ushauri wa kina.', icon: Users, to: 'madaktari', span: 'lg:col-span-2', tone: 'bg-surgical text-white' },
  { title: 'Patient Portal', text: 'Angalia miadi na rekodi zako (toleo la majaribio).', icon: UserRound, to: 'portal', span: '', tone: 'bg-white text-navy' },
  { title: 'Book Appointment', text: 'Chagua daktari, tarehe na muda unaokufaa.', icon: Calendar, to: 'miadi', span: '', tone: 'bg-cyan-soft text-navy' },
];

export default function ServicesBento({ go }: { go: (tab: string) => void }) {
  return (
    <section id="huduma-bento" className="bg-white py-20 sm:py-28" aria-labelledby="svc-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-surgical">Huduma kwa wagonjwa</p>
        <h2 id="svc-title" className="font-display mt-2 max-w-2xl text-3xl font-semibold text-navy sm:text-5xl">Kila huduma, hatua moja kutoka kwako.</h2>
        <p className="mt-3 max-w-2xl text-sm text-slate-500">
          Maelezo ni ya jumla. Orodha rasmi ya huduma zinazotolewa itathibitishwa na hospitali.
        </p>
        <div className="mt-10 grid auto-rows-[minmax(150px,auto)] grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {ITEMS.map((it, i) => (
            <motion.button
              key={it.title}
              onClick={() => go(it.to)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.7, delay: (i % 4) * 0.06, ease: [0.22, 1, 0.36, 1] }}
              whileHover={{ y: -4 }}
              className={`group flex flex-col justify-between rounded-3xl border border-slate-100 p-6 text-left shadow-sm transition-shadow duration-500 hover:shadow-xl ${it.span} ${it.tone}`}
            >
              <it.icon className="h-7 w-7 opacity-90" aria-hidden="true" />
              <div className="mt-6">
                <h3 className="text-lg font-bold">{it.title}</h3>
                <p className="mt-1 text-sm opacity-75">{it.text}</p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
