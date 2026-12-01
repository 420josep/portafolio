import type { Period } from './common';

export type ContactChannelId = 'email' | 'phone' | 'linkedin' | 'github' | 'location';

/** `pending` marca un canal identificado en el CV cuya URL aún no está disponible. */
export type ContactStatus = 'available' | 'pending';

export interface ContactChannel {
  readonly id: ContactChannelId;
  readonly label: string;
  readonly value: string;
  readonly href: string | null;
  readonly status: ContactStatus;
}

export interface Education {
  readonly id: string;
  readonly qualification: string;
  readonly institution: string;
  readonly period: Period;
  readonly location: string;
  readonly note?: string;
}

export interface Certification {
  readonly id: string;
  readonly name: string;
  readonly issuer: string;
  /** El CV indica que existe verificación, pero no incluye la URL. */
  readonly verificationUrl: string | null;
}

export interface LanguageSkill {
  readonly name: string;
  readonly level: string;
  readonly note?: string;
}

export interface Profile {
  readonly name: string;
  readonly title: string;
  readonly specialties: readonly string[];
  readonly location: string;
  readonly availability: string;
  readonly summary: readonly string[];
  readonly valueProposition: string;
  readonly focusAreas: readonly { readonly title: string; readonly description: string }[];
  readonly contact: readonly ContactChannel[];
  readonly education: readonly Education[];
  readonly certifications: readonly Certification[];
  readonly languages: readonly LanguageSkill[];
}
