/**
 * Copy for the calculation methodology. It is published on the skills page so
 * that anyone can audit where each figure comes from.
 */
export const METHODOLOGY_RULES: readonly { readonly title: string; readonly body: string }[] = [
  {
    title: 'Merged intervals',
    body: 'Months come from merging usage periods. If a technology was used across three simultaneous projects, that month counts once.',
  },
  {
    title: 'Effort kept apart',
    body: 'The sum of months per project is shown as accumulated effort and is never presented as calendar years of experience.',
  },
  {
    title: 'Approximate periods',
    body: 'My CV dates roles, not individual projects. Each project inherits its employer window and is flagged as approximate.',
  },
  {
    title: 'Primary and supporting use',
    body: 'Months are split between what a project was built with and what I only touched for a specific fix or a maintained module, so occasional use never outranks daily use.',
  },
  {
    title: 'Declared knowledge',
    body: 'Technologies listed in my CV without dated projects appear as declared knowledge, at zero months, instead of receiving an estimate.',
  },
];

export const LEVEL_CRITERIA =
  'Levels are derived from the data alone: core (36 months or more across 3 projects or more), advanced (18 months or more across 2 projects or more), intermediate (6 months or more) and early (less than 6 months).';
