import { Link } from 'react-router';

import { Reveal, Tag } from '@/components/ui';
import { getCompanyPath, getTechnologyName } from '@/data';
import type { Project } from '@/types';
import { cn } from '@/utils/cn';
import { formatMetric, formatPeriod } from '@/utils';

import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  readonly project: Project;
  readonly index: number;
  /** Flips the composition to break the symmetry of the grid. */
  readonly reversed?: boolean;
}

export function ProjectCard({ project, index, reversed = false }: ProjectCardProps) {
  /* Resolved from the role, not from the label: "Own project" names no employer
     and has no page to point at. */
  const companyPath = getCompanyPath(project.jobId);

  return (
    <Reveal>
      <article className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
        <div className={cn('lg:col-span-5', reversed ? 'lg:order-2 lg:col-start-8' : '')}>
          <ProjectVisual project={project} />
        </div>

        <div
          className={cn('lg:col-span-6', reversed ? 'lg:order-1 lg:col-start-1' : 'lg:col-start-7')}
        >
          <div className="flex items-baseline gap-4">
            <span className="font-mono text-xs text-clay">
              {String(index + 1).padStart(2, '0')}
            </span>
            <span className="eyebrow text-ink-subtle">{formatPeriod(project.period)}</span>
          </div>

          <h3 className="font-display mt-4 text-2xl leading-tight sm:text-3xl">{project.name}</h3>
          <p className="text-ink-subtle mt-2 text-sm">
            {companyPath ? (
              <Link
                to={companyPath}
                className="hover:text-clay border-ink/30 hover:border-clay border-b pb-0.5 transition-colors duration-200"
              >
                {project.company}
              </Link>
            ) : (
              project.company
            )}
          </p>

          <p className="text-ink-muted mt-6 text-base leading-relaxed">{project.summary}</p>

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
                    <span aria-hidden="true" className="bg-line-strong mt-2.5 h-px w-3 shrink-0" />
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
      </article>
    </Reveal>
  );
}
