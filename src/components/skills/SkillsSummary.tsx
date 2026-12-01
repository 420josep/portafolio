import { LEVEL_CRITERIA, METHODOLOGY_RULES } from '@/constants/methodology';
import type { ExperienceSummary } from '@/types';
import { formatMonths, formatRange } from '@/utils';

interface SkillsSummaryProps {
  readonly summary: ExperienceSummary;
}

export function SkillsSummary({ summary }: SkillsSummaryProps) {
  const stats = [
    { value: formatMonths(summary.totalCalendarMonths), label: 'Recorded experience' },
    {
      value: formatRange(summary.firstRecordedMonth, summary.lastRecordedMonth),
      label: 'Documented range',
    },
    { value: String(summary.technologiesWithProjects), label: 'Technologies with projects' },
    { value: String(summary.declaredTechnologies), label: 'Declared knowledge' },
  ];

  return (
    <div>
      <dl className="border-line grid grid-cols-2 gap-x-8 gap-y-10 border-t pt-10 lg:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label}>
            <dt className="eyebrow text-ink-subtle">{stat.label}</dt>
            <dd className="font-display mt-2 text-xl leading-tight lg:text-2xl">{stat.value}</dd>
          </div>
        ))}
      </dl>

      <div className="border-line mt-14 border-t pt-10">
        <h2 className="eyebrow text-ink-subtle">How this is calculated</h2>
        <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {METHODOLOGY_RULES.map((rule, index) => (
            <li key={rule.title}>
              <p className="font-mono text-xs text-clay">{String(index + 1).padStart(2, '0')}</p>
              <h3 className="mt-2 text-base">{rule.title}</h3>
              <p className="text-ink-muted mt-2 text-sm leading-relaxed">{rule.body}</p>
            </li>
          ))}
        </ul>
        <p className="text-ink-subtle mt-8 max-w-3xl text-sm">{LEVEL_CRITERIA}</p>
      </div>
    </div>
  );
}
