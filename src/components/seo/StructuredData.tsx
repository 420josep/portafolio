import { useEffect } from 'react';

import { getSiteUrl } from '@/constants/seo';
import { PROFILE } from '@/data';
import type { TechnologyExperience } from '@/types';
import { getPrimaryTechnologies } from '@/utils';

const SCRIPT_ID = 'person-structured-data';

interface StructuredDataProps {
  /** Derived experience, so `knowsAbout` follows the measured stack. */
  readonly technologies: readonly TechnologyExperience[];
}

/**
 * Person schema for search engines. The script node is built with the DOM API
 * instead of dangerouslySetInnerHTML, so no markup is ever injected as HTML.
 */
export function StructuredData({ technologies }: StructuredDataProps) {
  useEffect(() => {
    const origin = getSiteUrl();
    const sameAs = PROFILE.contact
      .filter((channel) => channel.href?.startsWith('http') ?? false)
      .map((channel) => channel.href);

    const payload = {
      '@context': 'https://schema.org',
      '@type': 'Person',
      name: PROFILE.name,
      jobTitle: PROFILE.title,
      description: PROFILE.summary[0],
      url: origin,
      address: { '@type': 'PostalAddress', addressLocality: PROFILE.location },
      sameAs,
      knowsAbout: getPrimaryTechnologies(technologies, 8).map((technology) => technology.name),
      alumniOf: PROFILE.education.map((item) => ({
        '@type': 'EducationalOrganization',
        name: item.institution,
      })),
    };

    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.id = SCRIPT_ID;
    script.textContent = JSON.stringify(payload);
    document.head.append(script);

    return () => {
      script.remove();
    };
  }, [technologies]);

  return null;
}
