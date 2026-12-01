import type { Profile } from '@/types';

/**
 * Professional profile. Everything here comes from my CV; contact channels
 * whose URL the document does not include are marked `pending` so they can be
 * completed without touching the interface.
 */
export const PROFILE: Profile = {
  name: 'J. Sebastián Palacio',
  title: 'Fullstack Developer',
  specialties: ['Frontend & Mobile Specialist', 'React · React Native · TypeScript'],
  location: 'Cali, Colombia',
  availability: 'Open to remote opportunities across LATAM',
  summary: [
    'Fullstack developer with 7+ years of professional experience building web applications, mobile products and backend services.',
    'Specialised in frontend and cross-platform mobile development using React, React Native and TypeScript, with complementary experience in backend architecture, APIs, databases, cloud infrastructure and application deployments.',
    'Contributed to commercial applications published on Google Play with a combined reach of 100K+ downloads for Dropi App, alongside other products exceeding 10K downloads. Developed a reusable React Native design system adopted across the mobile development team.',
    'Experienced in AI-assisted software development workflows, keeping technical direction and implementation responsibility.',
  ],
  valueProposition:
    'I turn complex operations — warehouses, returns, carrier integrations — into mobile and web products a team can actually maintain: reusable components, integrated APIs and reproducible development environments.',
  focusAreas: [
    {
      title: 'Cross-platform mobile products',
      description:
        'React Native and TypeScript from the first version to store release, with components shared across applications.',
    },
    {
      title: 'Frontend architecture',
      description:
        'Microfrontends, design systems and structural decisions that let a product grow without duplicating interface.',
    },
    {
      title: 'Backend and integrations',
      description:
        'REST APIs, OAuth authentication with external providers, microservices and asynchronous messaging.',
    },
    {
      title: 'Infrastructure and deployments',
      description:
        'Docker Compose environments, Google Cloud Platform deployments and migrations between cloud providers.',
    },
  ],
  contact: [
    {
      id: 'email',
      label: 'Email',
      value: 'joan.palacio@correounivalle.edu.co',
      href: 'mailto:joan.palacio@correounivalle.edu.co',
      status: 'available',
    },
    {
      id: 'phone',
      label: 'WhatsApp',
      value: '+57 318 896 3462',
      href: 'https://wa.me/573188963462',
      status: 'available',
    },
    {
      id: 'github',
      label: 'GitHub',
      value: 'github.com/420josep',
      href: 'https://github.com/420josep',
      status: 'available',
    },
    {
      id: 'linkedin',
      label: 'LinkedIn',
      value: 'Profile available on request',
      href: null,
      status: 'pending',
    },
    {
      id: 'location',
      label: 'Location',
      value: 'Cali, Colombia',
      href: null,
      status: 'available',
    },
  ],
  education: [
    {
      id: 'univalle-tecnologia',
      qualification: 'Technologist in Information Systems',
      institution: 'Universidad del Valle',
      period: {
        start: '2019-01',
        end: '2022-12',
        precision: 'approximate',
        note: 'The CV states the years 2019–2022 without months.',
      },
      location: 'Cali, Colombia',
    },
    {
      id: 'univalle-ingenieria',
      qualification: 'Systems Engineering studies',
      institution: 'Universidad del Valle',
      period: {
        start: '2011-01',
        end: '2014-12',
        precision: 'approximate',
        note: 'The CV states the years 2011–2014 without months.',
      },
      location: 'Cali, Colombia',
      note: 'Seven semesters completed.',
    },
  ],
  certifications: [
    {
      id: 'claude-code-in-action',
      name: 'Claude Code in Action',
      issuer: 'Anthropic',
      verificationUrl: null,
    },
    {
      id: 'react-avanzado',
      name: 'React Avanzado: Fullstack Next.js, Apollo, MongoDB y GraphQL',
      issuer: 'Udemy',
      verificationUrl: null,
    },
    {
      id: 'css-hackerrank',
      name: 'CSS Skills Certification',
      issuer: 'HackerRank',
      verificationUrl: null,
    },
  ],
  languages: [
    { name: 'Spanish', level: 'Native' },
    { name: 'English', level: 'B1 — Intermediate', note: 'Currently improving towards B2.' },
  ],
};
