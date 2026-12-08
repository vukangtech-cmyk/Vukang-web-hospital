import React from 'react';
import { DOCTORS_DATA } from '../../data';
import { PrototypeNotice } from './Placeholder';

export default function DoctorsPreview({ onBookDoctor, onAll }: { onBookDoctor: (id: string) => void; onAll: () => void }) {
  return (
    <section id="madaktari-preview" className="bg-mist py-20 sm:py-28" aria-labelledby="doc-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.2em] text-surgical">Timu ya madaktari</p>
            <h2 id="doc-title" className="font-display mt-2 text-3xl font-semibold text-navy sm:text-5xl">Wataalamu wa kukuhudumia.</h2>
          </div>
          <button onClick={onAll} className="text-sm font-bold text-surgical underline-offset-4 hover:underline">Tazama wote →</button>
        </div>
        <PrototypeNotice className="mt-6" />
        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {DOCTORS_DATA.slice(0, 3).map((d) => (
            <article key={d.id} className="overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-slate-100 transition-shadow duration-500 hover:shadow-xl">
              <div className="relative aspect-[4/3] bg-gradient-to-br from-cyan-soft/40 to-surgical/30">
                <img src={d.image} alt="" loading="lazy" decoding="async" className="h-full w-full object-cover" />
                <span className="absolute left-3 top-3 rounded-md bg-amber-100 px-2 py-0.5 text-[11px] font-bold text-amber-900">Mfano — si daktari halisi</span>
              </div>
              <div className="p-5">
                <h3 className="text-lg font-bold text-navy">{d.name}</h3>
                <p className="text-sm font-medium text-surgical">{d.specialty}</p>
                <p className="mt-2 text-xs text-slate-500">{d.education}</p>
                <p className="mt-2 text-xs text-slate-500">Siku: {d.availability.join(', ')}</p>
                <button onClick={() => onBookDoctor(d.id)} className="mt-4 w-full rounded-xl bg-navy py-2.5 text-sm font-bold text-white transition-transform duration-500 ease-vukang hover:-translate-y-0.5">
                  Weka miadi
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
