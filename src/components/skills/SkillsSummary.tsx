import { LEVEL_CRITERIA, METHODOLOGY_RULES } from '@/constants/methodology';
import type { ExperienceSummary } from '@/types';
import { formatMonths, formatRange, formatYearMonth } from '@/utils';

interface SkillsSummaryProps {
  readonly summary: ExperienceSummary;
}

export function SkillsSummary({ summary }: SkillsSummaryProps) {
  const stats = [
    // Time employed comes from the roles. Per-technology months are never
    // added up to produce it: several tools share the same months by design.
    { value: formatMonths(summary.totalCalendarMonths), label: 'Time employed' },
    {
      value: formatRange(summary.firstRecordedMonth, summary.lastRecordedMonth),
      label: 'Documented range',
    },
    { value: String(summary.technologiesWithUsage), label: 'Technologies with declared use' },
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
        <h2 className="eyebrow text-ink-subtle">How these figures are built</h2>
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
        <p className="text-ink-subtle mt-4 max-w-3xl font-mono text-xs">
          Data as of {formatYearMonth(summary.asOf)}.
          {summary.estimatedUsageCount > 0
            ? ` ${String(summary.estimatedUsageCount)} usage figures are still estimates, marked as such on every technology they affect.`
            : ''}
        </p>
      </div>
    </div>
  );
}
