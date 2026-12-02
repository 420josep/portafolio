import { Link } from 'react-router';

import { Reveal, SectionHeading } from '@/components/ui';
import { JOBS, getCompanyPath } from '@/data';
import { formatMonths, formatPeriod, monthSpan } from '@/utils';

const VISIBLE_HIGHLIGHTS = 3;

export function ExperienceTimeline() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-title"
      className="bg-canvas-raised border-line border-y"
    >
      <div className="shell py-section">
        <SectionHeading index="04 — Career" title="Professional experience" id="experience-title" />

        <ol className="mt-20">
          {JOBS.map((job, index) => {
            const months = monthSpan(
              job.period.start,
              job.period.end === 'present' ? job.period.start : job.period.end,
            );
            const extra = job.highlights.slice(VISIBLE_HIGHLIGHTS);
            // Only roles with projects behind them have a page to open.
            const companyPath = getCompanyPath(job.id);

            return (
              <Reveal key={job.id}>
                <li className="border-line grid gap-6 border-t py-10 lg:grid-cols-12 lg:gap-10">
                  <div className="lg:col-span-3">
                    <p className="eyebrow text-ink-subtle">{formatPeriod(job.period)}</p>
                    <p className="text-ink-subtle mt-2 font-mono text-xs">{formatMonths(months)}</p>
                  </div>

                  <div className="lg:col-span-8 lg:col-start-5">
                    <div className="flex items-baseline gap-4">
                      <span className="font-mono text-xs text-clay">
                        {String(JOBS.length - index).padStart(2, '0')}
                      </span>
                      <h3 className="font-display text-2xl leading-tight">
                        {companyPath ? (
                          <Link
                            to={companyPath}
                            className="hover:text-clay border-ink/30 hover:border-clay border-b pb-0.5 transition-colors duration-200"
                          >
                            {job.company}
                          </Link>
                        ) : (
                          job.company
                        )}
                      </h3>
                    </div>
                    <p className="text-ink-muted mt-2 text-sm">{job.role}</p>

                    <ul className="mt-6 space-y-3">
                      {job.highlights.slice(0, VISIBLE_HIGHLIGHTS).map((highlight) => (
                        <li
                          key={highlight.slice(0, 32)}
                          className="text-ink-muted flex gap-3 text-sm"
                        >
                          <span
                            aria-hidden="true"
                            className="bg-line-strong mt-2.5 h-px w-3 shrink-0"
                          />
                          <span className="leading-relaxed">{highlight}</span>
                        </li>
                      ))}
                    </ul>

                    {extra.length > 0 ? (
                      <details className="group mt-5">
                        <summary className="text-ink hover:text-clay marker:content-none inline-flex cursor-pointer items-center gap-2 text-sm transition-colors">
                          <span className="border-ink/30 group-hover:border-clay border-b pb-0.5">
                            {`Show ${String(extra.length)} more responsibilities`}
                          </span>
                        </summary>
                        <ul className="mt-4 space-y-3">
                          {extra.map((highlight) => (
                            <li
                              key={highlight.slice(0, 32)}
                              className="text-ink-muted flex gap-3 text-sm"
                            >
                              <span
                                aria-hidden="true"
                                className="bg-line-strong mt-2.5 h-px w-3 shrink-0"
                              />
                              <span className="leading-relaxed">{highlight}</span>
                            </li>
                          ))}
                        </ul>
                      </details>
                    ) : null}
                  </div>
                </li>
              </Reveal>
            );
          })}
        </ol>
      </div>
    </section>
  );
}
