import React from 'react';
import { MapPin, Phone, Mail, Clock, Siren } from 'lucide-react';
import ContactValue from './Placeholder';

export default function ContactStrip({ onContact }: { onContact: () => void }) {
  const rows = [
    { icon: MapPin, label: 'Anwani', el: <ContactValue field="address" dark /> },
    { icon: Phone, label: 'Simu', el: <ContactValue field="phone" dark render={(v) => <a href={`tel:${v.replace(/\s/g, '')}`} className="hover:underline">{v}</a>} /> },
    { icon: Siren, label: 'Dharura', el: <ContactValue field="emergencyPhone" dark render={(v) => <a href={`tel:${v.replace(/\s/g, '')}`} className="font-bold hover:underline">{v}</a>} /> },
    { icon: Mail, label: 'Barua pepe', el: <ContactValue field="email" dark render={(v) => <a href={`mailto:${v}`} className="hover:underline">{v}</a>} /> },
    { icon: Clock, label: 'Saa za kazi', el: <ContactValue field="openingHours" dark /> },
  ];
  return (
    <section id="mawasiliano" className="bg-navy py-16 text-white" aria-labelledby="contact-title">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <h2 id="contact-title" className="font-display text-3xl font-semibold sm:text-4xl">Mawasiliano na eneo</h2>
        <p className="mt-2 max-w-xl text-sm text-white/70">
          Taarifa rasmi (anwani, namba, saa) zitaonekana hapa baada ya hospitali kuzithibitisha. Kwa dharura halisi, tumia huduma za dharura za eneo lako.
        </p>
        <ul className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {rows.map((r) => (
            <li key={r.label} className="glass flex gap-3 rounded-2xl p-4">
              <r.icon className="mt-0.5 h-5 w-5 shrink-0 text-cyan-soft" aria-hidden="true" />
              <div className="text-sm">
                <p className="text-xs font-bold uppercase tracking-wider text-cyan-soft">{r.label}</p>
                <div className="mt-1">{r.el}</div>
              </div>
            </li>
          ))}
        </ul>
        <button onClick={onContact} className="mt-8 rounded-xl bg-cyan-soft px-6 py-3 text-sm font-bold text-navy transition-transform duration-500 ease-vukang hover:-translate-y-0.5">
          Tuma ujumbe
        </button>
      </div>
    </section>
  );
}
