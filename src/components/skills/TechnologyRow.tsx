import { ChevronDown } from 'lucide-react';
import { useId, useState } from 'react';

import { MeasureBar, Tag } from '@/components/ui';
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
  /** Global declared-month maximum: keeps bars comparable across categories. */
  readonly scaleMax: number;
}

export function TechnologyRow({ technology, scaleMax }: TechnologyRowProps) {
  const [open, setOpen] = useState(false);
  const detailId = useId();
  const isDeclared = technology.evidence === 'declared';

  // Solid bar: months actually declared. Ghost behind it: the window they sit in.
  const activeFraction = scaleMax > 0 ? technology.activeMonths / scaleMax : 0;
  const windowFraction = scaleMax > 0 ? technology.spanMonths / scaleMax : 0;
  const isPartial = technology.activeMonths < technology.spanMonths;

  const projects = technology.projectIds
    .map((id) => getProjectById(id))
    .filter((project): project is NonNullable<typeof project> => project !== undefined);

  const summaryContent = (
    <div className="grid w-full grid-cols-12 items-center gap-x-4 gap-y-2 py-4">
      <div className="col-span-9 flex flex-wrap items-center gap-x-3 gap-y-1 sm:col-span-4">
        <span className="text-base">{technology.name}</span>
        <Tag
          tone={isDeclared || technology.hasEstimatedMonths ? 'muted' : 'default'}
          className="shrink-0"
        >
          {formatLevel(technology.level)}
        </Tag>
        {technology.hasEstimatedMonths ? (
          <span className="text-ink-subtle font-mono text-[0.625rem]">estimated</span>
        ) : null}
      </div>

      <div className="col-span-12 sm:col-span-4">
        {isDeclared ? (
          <span className="text-ink-subtle font-mono text-[0.6875rem]">
            No commercial use recorded
          </span>
        ) : (
          <MeasureBar
            className="h-1.5"
            fraction={activeFraction}
            windowFraction={isPartial ? windowFraction : undefined}
            label={
              isPartial
                ? `${formatMonths(technology.activeMonths)} of declared use within a ${formatMonths(technology.spanMonths)} window`
                : `${formatMonths(technology.activeMonths)} of declared use`
            }
          />
        )}
      </div>

      <span className="text-ink-muted col-span-7 text-sm sm:col-span-2">
        {isDeclared ? '—' : formatMonths(technology.activeMonths)}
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
            <dt className="eyebrow text-ink-subtle">Declared use</dt>
            <dd className="mt-2 text-sm">
              {formatMonths(technology.activeMonths)}
              <span className="text-ink-subtle block text-xs">
                {technology.supportingMonths > 0
                  ? `${formatMonths(technology.primaryMonths)} primary · ${formatMonths(technology.supportingMonths)} supporting`
                  : 'All of it primary use'}
              </span>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-ink-subtle">Window</dt>
            <dd className="mt-2 text-sm">
              {formatMonths(technology.spanMonths)}
              <span className="text-ink-subtle block text-xs">
                {technology.spans.length > 1
                  ? `Across ${String(technology.spans.length)} periods, gaps excluded`
                  : isPartial
                    ? 'Calendar the use sits inside, not filled by it'
                    : 'Used throughout the window'}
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
                  {project.context === 'non-commercial' ? (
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

        {technology.hasEstimatedMonths ? (
          <p className="text-ink-subtle mt-5 font-mono text-[0.6875rem]">
            Estimated: the months were seeded from the role's length and are still to be confirmed.
          </p>
        ) : technology.precision === 'approximate' ? (
          <p className="text-ink-subtle mt-5 font-mono text-[0.6875rem]">
            The window comes from the role dates; the CV does not date individual projects.
          </p>
        ) : null}
      </div>
    </li>
  );
}
