import { Reveal, Tag } from '@/components/ui';
import { getTechnologyName } from '@/data';
import type { Project } from '@/types';
import { formatMetric, formatPeriod, formatPrecision } from '@/utils';

interface CompanyProjectEntryProps {
  readonly project: Project;
}

/**
 * One project in a company's record.
 *
 * It carries the same content as the card on the home page and deliberately
 * drops the card's furniture: no visual tile, no alternating sides and no
 * ordinal. Ten tiles down one page would be wallpaper, and counting the work
 * from one to ten says nothing the date beside it does not already say.
 */
export function CompanyProjectEntry({ project }: CompanyProjectEntryProps) {
  const derived = formatPrecision(project.period.precision);

  return (
    <Reveal>
      <article id={`project-${project.id}`} className="scroll-mt-28">
        <div className="grid gap-x-10 gap-y-6 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <p className="eyebrow text-ink-subtle">{formatPeriod(project.period)}</p>
            {derived ? (
              <p className="text-ink-subtle mt-2 font-mono text-xs" title={project.period.note}>
                {derived}
              </p>
            ) : null}
            <p className="text-ink-subtle mt-2 font-mono text-xs">{project.visual.caption}</p>
          </div>

          <div className="lg:col-span-9">
            <h3 className="font-display text-2xl leading-tight sm:text-3xl">{project.name}</h3>
            <p className="text-ink-muted mt-5 max-w-prose text-base leading-relaxed">
              {project.summary}
            </p>

            <div className="mt-8 grid gap-8 sm:grid-cols-2">
              <div>
                <h4 className="eyebrow text-ink-subtle">Problem</h4>
                <p className="text-ink-muted mt-3 text-sm leading-relaxed">{project.problem}</p>
              </div>
              <div>
                <h4 className="eyebrow text-ink-subtle">My contribution</h4>
                <ul className="mt-3 space-y-2">
                  {project.contribution.map((item) => (
                    <li key={item.slice(0, 32)} className="text-ink-muted flex gap-3 text-sm">
                      <span
                        aria-hidden="true"
                        className="bg-line-strong mt-2.5 h-px w-3 shrink-0"
                      />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {project.metrics.length > 0 ? (
              <dl className="border-line mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t pt-6">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <dt className="eyebrow text-ink-subtle">{metric.label}</dt>
                    <dd className="font-display mt-1 text-lg">{formatMetric(metric)}</dd>
                  </div>
                ))}
              </dl>
            ) : null}

            {project.technologies.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-2">
                {project.technologies.map((technology) => (
                  <li key={technology}>
                    <Tag tone="muted">{getTechnologyName(technology)}</Tag>
                  </li>
                ))}
              </ul>
            ) : null}

            {project.links.length > 0 ? (
              <ul className="mt-8 flex flex-wrap gap-6">
                {project.links.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-clay border-ink/30 hover:border-clay border-b pb-0.5 text-sm transition-colors duration-200"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            ) : null}
          </div>
        </div>
      </article>
    </Reveal>
  );
}
