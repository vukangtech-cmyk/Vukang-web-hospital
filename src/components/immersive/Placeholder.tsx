import React from 'react';
import { SITE, ContactKey } from '../../siteConfig';

const LABELS: Record<ContactKey, string> = {
  address: 'Anwani rasmi',
  phone: 'Namba ya simu',
  emergencyPhone: 'Namba ya dharura',
  email: 'Barua pepe',
  openingHours: 'Saa za kazi',
  mapsUrl: 'Kiungo cha ramani',
};

/** Renders a verified contact value or a clearly-marked placeholder badge. */
export default function ContactValue({
  field,
  render,
  dark = false,
}: {
  field: ContactKey;
  render?: (value: string) => React.ReactNode;
  dark?: boolean;
}) {
  const value = SITE.contact[field];
  if (value) return <>{render ? render(value) : value}</>;
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-dashed px-2 py-0.5 text-xs font-semibold ${
        dark ? 'border-amber-300/60 text-amber-200' : 'border-amber-400 bg-amber-50 text-amber-800'
      }`}
      title="Taarifa hii haijathibitishwa bado — itajazwa na hospitali"
    >
      [Placeholder] {LABELS[field]} — inasubiri uthibitisho
    </span>
  );
}

export function PrototypeNotice({ className = '' }: { className?: string }) {
  if (SITE.verified) return null;
  return (
    <div className={`rounded-xl border border-amber-300 bg-amber-50 px-4 py-2.5 text-xs text-amber-900 ${className}`} role="note">
      <strong>Toleo la mfano (prototype):</strong> maudhui, majina ya madaktari, mawasiliano na maoni vinavyoonekana ni
      vya kielelezo. Havijathibitishwa na hospitali.
    </div>
  );
}
