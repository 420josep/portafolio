import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';

import { Tag } from '@/components/ui';
import { getProjectById } from '@/data';
import type { TechnologyExperience } from '@/types';
import { cn } from '@/utils/cn';
import {
  describeLevel,
  formatLevel,
  formatMonths,
  formatPeriod,
  formatProjectCount,
  formatRange,
} from '@/utils';

interface TechnologyRowProps {
  readonly technology: TechnologyExperience;
  /** Global primary-month maximum: keeps bars comparable across categories. */
  readonly scaleMax: number;
}

const clamp = (value: number): number => Math.min(Math.max(value, 0), 100);

export function TechnologyRow({ technology, scaleMax }: TechnologyRowProps) {
  const [open, setOpen] = useState(false);
  const detailId = useId();
  const isDeclared = technology.evidence === 'declared';

  const primaryWidth = scaleMax > 0 ? clamp((technology.primaryMonths / scaleMax) * 100) : 0;
  const totalWidth = scaleMax > 0 ? clamp((technology.calendarMonths / scaleMax) * 100) : 0;
  const headlineMonths =
    technology.primaryMonths > 0 ? technology.primaryMonths : technology.calendarMonths;

  const projects = technology.projectIds
    .map((id) => getProjectById(id))
    .filter((project): project is NonNullable<typeof project> => project !== undefined);

  const summaryContent = (
    <div className="grid w-full grid-cols-12 items-center gap-x-4 gap-y-2 py-4">
      <div className="col-span-9 flex flex-wrap items-center gap-x-3 gap-y-1 sm:col-span-4">
        <span className="text-base">{technology.name}</span>
        <Tag tone={isDeclared ? 'muted' : 'default'} className="shrink-0">
          {formatLevel(technology.level)}
        </Tag>
      </div>

      <div className="col-span-12 sm:col-span-4">
        {isDeclared ? (
          <span className="text-ink-subtle font-mono text-[0.6875rem]">No verifiable period</span>
        ) : (
          <div
            className="bg-line relative h-1.5 w-full rounded-full"
            role="img"
            aria-label={
              technology.supportingMonths > 0
                ? `${formatMonths(technology.primaryMonths)} of primary use and ${formatMonths(technology.supportingMonths)} of supporting use`
                : `${formatMonths(technology.calendarMonths)} of recorded experience`
            }
          >
            {/* Lighter segment: months covered only by supporting use. */}
            <span
              className="bg-petrol/30 absolute inset-y-0 left-0 block rounded-full"
              style={{ width: `${String(totalWidth)}%` }}
            />
            <span
              className="bg-petrol absolute inset-y-0 left-0 block rounded-full"
              style={{ width: `${String(primaryWidth)}%` }}
            />
          </div>
        )}
      </div>

      <span className="text-ink-muted col-span-7 text-sm sm:col-span-2">
        {isDeclared ? '—' : formatMonths(headlineMonths)}
      </span>

      <span className="text-ink-subtle col-span-2 text-right text-xs sm:col-span-1">
        {technology.projectCount > 0 ? technology.projectCount : '—'}
      </span>

      <span className="col-span-3 flex justify-end sm:col-span-1">
        {isDeclared ? null : (
          <ChevronDown
            aria-hidden="true"
            className={cn(
              'text-ink-subtle size-4 transition-transform duration-200',
              open ? 'rotate-180' : '',
            )}
          />
        )}
      </span>
    </div>
  );

  return (
    <li className="border-line border-b">
      {isDeclared ? (
        <div className="px-1">{summaryContent}</div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen((value) => !value)}
          aria-expanded={open}
          aria-controls={detailId}
          className="hover:bg-canvas-raised w-full cursor-pointer rounded-sm px-1 text-left transition-colors duration-200"
        >
          {summaryContent}
        </button>
      )}

      <div
        id={detailId}
        hidden={!open}
        className="border-line bg-canvas-raised mb-4 rounded-sm border px-5 py-6"
      >
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <dt className="eyebrow text-ink-subtle">First and last use</dt>
            <dd className="mt-2 text-sm">{formatRange(technology.firstUse, technology.lastUse)}</dd>
          </div>
          <div>
            <dt className="eyebrow text-ink-subtle">Supporting use</dt>
            <dd className="mt-2 text-sm">
              {technology.supportingMonths > 0 ? formatMonths(technology.supportingMonths) : '—'}
              <span className="text-ink-subtle block text-xs">
                Months covered only by secondary work
              </span>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-ink-subtle">Accumulated effort</dt>
            <dd className="mt-2 text-sm">
              {formatMonths(technology.effortMonths)}
              <span className="text-ink-subtle block text-xs">
                Sum per project, not calendar months
              </span>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-ink-subtle">Derived level</dt>
            <dd className="mt-2 text-sm">
              {formatLevel(technology.level)}
              <span className="text-ink-subtle block text-xs">
                {describeLevel(technology.level)}
              </span>
            </dd>
          </div>
        </dl>

        {technology.note ? (
          <p className="text-ink-muted border-line mt-6 border-t pt-4 text-sm">{technology.note}</p>
        ) : null}

        <h4 className="eyebrow text-ink-subtle border-line mt-6 border-t pt-4">
          {formatProjectCount(technology.projectCount)}
        </h4>
        <ul className="mt-3 space-y-2">
          {projects.map((project) => {
            const isSupporting = technology.supportingProjectIds.includes(project.id);

            return (
              <li key={project.id} className="flex flex-wrap items-baseline justify-between gap-2">
                <span className="text-sm">
                  {project.name}
                  <span className="text-ink-subtle"> · {project.company}</span>
                  {isSupporting ? (
                    <span className="text-ink-subtle font-mono text-[0.625rem]"> · supporting</span>
                  ) : null}
                  {project.context === 'academic' ? (
                    <span className="text-ink-subtle font-mono text-[0.625rem]">
                      {' '}
                      · non-commercial
                    </span>
                  ) : null}
                </span>
                <span className="text-ink-subtle font-mono text-[0.6875rem]">
                  {formatPeriod(project.period)}
                </span>
              </li>
            );
          })}
        </ul>

        {technology.precision === 'approximate' ? (
          <p className="text-ink-subtle mt-5 font-mono text-[0.6875rem]">
            Approximate estimate: the period comes from the role, not from the project.
          </p>
        ) : null}
      </div>
    </li>
  );
}
