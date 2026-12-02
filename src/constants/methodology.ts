import { LEVEL_THRESHOLDS } from '@/utils/experience';
import { describeLevel, formatLevel } from '@/utils/format';

/**
 * Copy for the methodology behind the figures. It is published on the skills
 * page so that anyone can audit where each number comes from — including which
 * ones are measured and which ones I state myself.
 */
export const METHODOLOGY_RULES: readonly { readonly title: string; readonly body: string }[] = [
  {
    title: 'Declared months',
    body: 'For each role I state how many months I actually used each technology. Being employed somewhere for two years does not mean two years of every tool on its stack, so the figure is mine to declare rather than something read off a contract.',
  },
  {
    title: 'Dated windows',
    body: 'Every figure is bounded by the role dates behind it, which are literal from my CV. A declared figure can never exceed the window it sits in, so the arithmetic stays checkable even where the months are self-reported.',
  },
  {
    title: 'How much, not when',
    body: 'Months say how much, not when inside the window. A partly used window is drawn at its real width with a sparse pattern rather than as a shorter solid bar, because narrowing it would invent dates I do not have.',
  },
  {
    title: 'Primary and supporting use',
    body: 'Months are split between what the work was built with and what I only touched for a specific fix or a maintained module, so occasional use never outranks daily use.',
  },
  {
    title: 'The columns do not add up',
    body: 'Several technologies share the same months by definition: one month of work can be React Native, TypeScript and PostgreSQL at once. Time employed is measured from the roles alone and never by adding technologies together.',
  },
  {
    title: 'Declared knowledge and estimates',
    body: 'Technologies I know but never used commercially appear as declared knowledge, at zero months, instead of receiving an estimate. Figures still seeded from a role length are marked as estimates until I confirm them.',
  },
];

/** Derived from the thresholds the engine applies, so the two cannot drift. */
export const LEVEL_CRITERIA = [
  'Levels are derived from the declared data alone:',
  `${formatLevel('core').toLowerCase()} (${describeLevel('core').toLowerCase().replace(/\.$/, '')}),`,
  `${formatLevel('advanced').toLowerCase()} (${describeLevel('advanced').toLowerCase().replace(/\.$/, '')}),`,
  `${formatLevel('intermediate').toLowerCase()} (${String(LEVEL_THRESHOLDS.intermediate.months)} declared months or more)`,
  `and ${formatLevel('foundational').toLowerCase()} (less than ${String(LEVEL_THRESHOLDS.intermediate.months)}).`,
].join(' ');
