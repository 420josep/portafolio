import { PROFILE } from '@/data';
import type { Company } from '@/types';
import { formatCompanyYears, formatProjectCount } from '@/utils';

export interface PageMeta {
  readonly title: string;
  readonly description: string;
  /** Path relative to the site root, used for the canonical URL. */
  readonly path: string;
}

export const SITE = {
  name: PROFILE.name,
  locale: 'en_US',
  image: '/og-image.png',
  imageAlt: `${PROFILE.name} — ${PROFILE.title}`,
} as const;

/**
 * Site origin. It comes from VITE_SITE_URL at build time and falls back to the
 * current origin, so a preview deployment still emits coherent canonical URLs.
 */
export function getSiteUrl(): string {
  const configured = import.meta.env.VITE_SITE_URL;

  if (typeof configured === 'string' && configured.length > 0) {
    return configured.replace(/\/+$/, '');
  }

  return typeof window === 'undefined' ? '' : window.location.origin;
}

export const PAGE_META = {
  home: {
    title: `${PROFILE.name} — Fullstack Developer, Frontend & Mobile`,
    description:
      'Fullstack developer with 7+ years building web applications, mobile products and backend services with React, React Native and TypeScript. Projects, career and contact.',
    path: '/',
  },
  skills: {
    title: `Skills and technologies — ${PROFILE.name}`,
    description:
      'Technology experience calculated from real project periods: calendar months, accumulated effort, first and last use, and the projects behind every figure.',
    path: '/skills',
  },
  notFound: {
    title: `Page not found — ${PROFILE.name}`,
    description: 'The link does not match any section of this portfolio.',
    path: '/404',
  },
} as const satisfies Record<string, PageMeta>;

/**
 * Metadata for a company page. There is one per employer, so it is built from
 * the data rather than written out above.
 */
export function buildCompanyMeta(company: Company): PageMeta {
  const role = company.roles[0]?.job.role ?? 'Developer';

  return {
    title: `${company.name} — projects | ${PROFILE.name}`,
    description: `${formatProjectCount(company.projectCount)} built at ${company.name} as ${role} (${formatCompanyYears(company)}), most recent first: the problem each one solved, what I contributed and the stack behind it.`,
    path: `/work/${company.slug}`,
  };
}
