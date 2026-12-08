/**
 * Single source of truth for hospital identity & contact details.
 *
 * IMPORTANT: Every value here marked `null` is UNVERIFIED. The UI renders a clear
 * "placeholder" badge for it. Replace with official data supplied by the hospital
 * (and set `verified: true`) before any public launch. Do NOT invent contacts,
 * hours, addresses, certifications or equipment.
 */
export const SITE = {
  brandName: 'Vukang Hospital',
  tagline: 'Precision Medicine. Human-Centered Care.',
  // Flip to true only after the hospital has supplied & approved all content below.
  verified: false,
  contact: {
    address: null as string | null,
    phone: null as string | null,
    emergencyPhone: null as string | null,
    email: null as string | null,
    openingHours: null as string | null,
    mapsUrl: null as string | null,
  },
};

export type ContactKey = keyof typeof SITE.contact;
