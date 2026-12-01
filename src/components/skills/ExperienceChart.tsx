import type { TechnologyExperience } from '@/types';
import { formatMonths, formatRange } from '@/utils';

interface ExperienceChartProps {
  readonly technologies: readonly TechnologyExperience[];
  readonly limit?: number;
}

const YEAR = 12;

/**
 * Línea temporal de uso. Cada tramo corresponde a un periodo real de proyecto,
 * de modo que los huecos entre tramos también son información: no se dibuja una
 * barra continua donde no hubo uso registrado.
 */
export function ExperienceChart({ technologies, limit = 10 }: ExperienceChartProps) {
  const rows = technologies
    .filter((technology) => technology.intervals.length > 0)
    .slice(0, limit);

  if (rows.length === 0) {
    return null;
  }

  const starts = rows.flatMap((row) => row.intervals.map((interval) => interval.start));
  const ends = rows.flatMap((row) => row.intervals.map((interval) => interval.end));
  const globalStart = Math.floor(Math.min(...starts) / YEAR) * YEAR;
  const globalEnd = (Math.floor(Math.max(...ends) / YEAR) + 1) * YEAR - 1;
  const total = globalEnd - globalStart + 1;

  const years = Array.from(
    { length: Math.round(total / YEAR) },
    (_, index) => Math.floor(globalStart / YEAR) + index,
  );

  const toPercent = (value: number): number => (value / total) * 100;

  return (
    <div className="overflow-x-auto pb-2">
      <div className="min-w-[44rem]">
        <div className="grid grid-cols-[9rem_1fr] gap-x-5">
          <p className="eyebrow text-ink-subtle self-end pb-2">Tecnología</p>
          <div className="border-line relative h-6 border-b">
            {years.map((year) => (
              <span
                key={year}
                className="text-ink-subtle absolute bottom-1 font-mono text-[0.625rem]"
                style={{ left: `${String(toPercent((year * YEAR - globalStart)))}%` }}
              >
                {year}
              </span>
            ))}
          </div>

          {rows.map((row) => (
            <div key={row.id} className="contents">
              <p className="border-line truncate border-b py-3 pr-2 text-sm">{row.name}</p>
              <div
                className="border-line relative border-b py-3"
                aria-label={`${row.name}: ${formatRange(row.firstUse, row.lastUse)}, ${formatMonths(row.calendarMonths)}`}
                role="img"
              >
                <span aria-hidden="true" className="absolute inset-0">
                  {years.map((year) => (
                    <span
                      key={year}
                      className="bg-line/60 absolute inset-y-0 w-px"
                      style={{ left: `${String(toPercent(year * YEAR - globalStart))}%` }}
                    />
                  ))}
                </span>
                {row.intervals.map((interval) => (
                  <span
                    key={`${String(interval.start)}-${String(interval.end)}`}
                    aria-hidden="true"
                    className="bg-petrol absolute top-1/2 h-2 -translate-y-1/2 rounded-full"
                    style={{
                      left: `${String(toPercent(interval.start - globalStart))}%`,
                      width: `${String(Math.max(toPercent(interval.end - interval.start + 1), 0.6))}%`,
                    }}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
