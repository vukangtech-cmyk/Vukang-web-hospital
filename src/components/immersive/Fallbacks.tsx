import React from 'react';
import type { SpecialtyId } from './AnatomyScene';

/** Static, zero-JS-cost illustrations used before/without WebGL. */
export function CampusFallback() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMax slice" className="w-full h-full" aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#bfeae6" />
          <stop offset="1" stopColor="#f5f9fa" />
        </linearGradient>
        <linearGradient id="glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#bdeeea" />
          <stop offset="1" stopColor="#5fb9b3" />
        </linearGradient>
      </defs>
      <rect width="800" height="500" fill="url(#sky)" />
      <rect y="400" width="800" height="100" fill="#9bd3a8" />
      <rect x="320" y="400" width="160" height="100" fill="#e7eef0" />
      <rect x="150" y="270" width="500" height="130" fill="url(#glass)" stroke="#0D4F4B" strokeOpacity=".25" />
      <rect x="340" y="180" width="120" height="220" fill="url(#glass)" stroke="#0D4F4B" strokeOpacity=".25" />
      <rect x="40" y="320" width="120" height="80" fill="url(#glass)" />
      <rect x="640" y="320" width="120" height="80" fill="url(#glass)" />
      {[290, 320, 350, 380].map((y) => (
        <line key={y} x1="150" x2="650" y1={y} y2={y} stroke="#fff" strokeOpacity=".7" />
      ))}
      <rect x="382" y="215" width="36" height="10" fill="#8BE9E3" />
      <rect x="395" y="202" width="10" height="36" fill="#8BE9E3" />
      {[90, 200, 590, 710].map((x) => (
        <g key={x}>
          <rect x={x - 4} y="405" width="8" height="30" fill="#6b4f3a" />
          <circle cx={x} cy="392" r="26" fill="#2f8f6b" />
        </g>
      ))}
    </svg>
  );
}

export function TechFallback() {
  return (
    <svg viewBox="0 0 800 500" preserveAspectRatio="xMidYMid slice" className="w-full h-full" aria-hidden="true">
      <rect width="800" height="500" fill="#102B46" />
      <ellipse cx="400" cy="430" rx="300" ry="40" fill="#0b1c2e" />
      <circle cx="400" cy="250" r="130" fill="#f4f8f9" />
      <circle cx="400" cy="250" r="82" fill="#102B46" />
      <circle cx="400" cy="250" r="86" fill="none" stroke="#8BE9E3" strokeWidth="4" />
      <rect x="250" y="300" width="300" height="26" rx="8" fill="#1c4468" />
      <rect x="90" y="150" width="130" height="80" rx="6" fill="#0b1c2e" stroke="#0D4F4B" strokeWidth="3" />
      <rect x="600" y="170" width="100" height="64" rx="6" fill="#0b1c2e" stroke="#8BE9E3" strokeOpacity=".6" strokeWidth="3" />
    </svg>
  );
}

const ORGAN_COLOR: Record<SpecialtyId, string> = {
  cardiology: '#f43f5e',
  neurology: '#a78bfa',
  pulmonology: '#38bdf8',
  pediatrics: '#10b981',
  general: '#f59e0b',
};

export function AnatomyFallback({ active }: { active: SpecialtyId }) {
  const on = (id: SpecialtyId) => (active === id ? 1 : 0.18);
  return (
    <svg viewBox="0 0 300 460" className="w-full h-full" aria-hidden="true">
      <g fill="#8BE9E3" fillOpacity=".22" stroke="#0D4F4B" strokeOpacity=".3">
        <circle cx="150" cy="62" r="34" />
        <rect x="96" y="104" width="108" height="170" rx="46" />
        <rect x="52" y="112" width="30" height="130" rx="15" />
        <rect x="218" y="112" width="30" height="130" rx="15" />
        <rect x="108" y="270" width="36" height="160" rx="16" />
        <rect x="156" y="270" width="36" height="160" rx="16" />
      </g>
      <circle cx="150" cy="62" r="22" fill={ORGAN_COLOR.neurology} opacity={on('neurology')} />
      <ellipse cx="124" cy="160" rx="20" ry="36" fill={ORGAN_COLOR.pulmonology} opacity={on('pulmonology')} />
      <ellipse cx="176" cy="160" rx="20" ry="36" fill={ORGAN_COLOR.pulmonology} opacity={on('pulmonology')} />
      <circle cx="158" cy="168" r="16" fill={ORGAN_COLOR.cardiology} opacity={on('cardiology')} />
      <ellipse cx="150" cy="232" rx="34" ry="22" fill={ORGAN_COLOR.general} opacity={on('general')} />
      {active === 'pediatrics' && (
        <rect x="40" y="40" width="220" height="400" rx="40" fill="none" stroke={ORGAN_COLOR.pediatrics} strokeWidth="3" strokeDasharray="8 6" />
      )}
    </svg>
  );
}

export { ORGAN_COLOR };
