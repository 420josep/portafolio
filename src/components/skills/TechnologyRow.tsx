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
  /** Máximo global de meses: mantiene las barras comparables entre categorías. */
  readonly scaleMax: number;
}

export function TechnologyRow({ technology, scaleMax }: TechnologyRowProps) {
  const [open, setOpen] = useState(false);
  const detailId = useId();
  const isDeclared = technology.evidence === 'declared';
  const width = scaleMax > 0 ? (technology.calendarMonths / scaleMax) * 100 : 0;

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
          <span className="text-ink-subtle font-mono text-[0.6875rem]">
            Sin periodo verificable
          </span>
        ) : (
          <div
            className="bg-line relative h-1.5 w-full rounded-full"
            role="img"
            aria-label={`${formatMonths(technology.calendarMonths)} de experiencia registrada`}
          >
            <span
              className="bg-petrol absolute inset-y-0 left-0 block rounded-full"
              style={{ width: `${String(width)}%` }}
            />
          </div>
        )}
      </div>

      <span className="text-ink-muted col-span-7 text-sm sm:col-span-2">
        {isDeclared ? '—' : formatMonths(technology.calendarMonths)}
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
        <dl className="grid gap-6 sm:grid-cols-3">
          <div>
            <dt className="eyebrow text-ink-subtle">Primer y último uso</dt>
            <dd className="mt-2 text-sm">
              {formatRange(technology.firstUse, technology.lastUse)}
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-ink-subtle">Esfuerzo acumulado</dt>
            <dd className="mt-2 text-sm">
              {formatMonths(technology.effortMonths)}
              <span className="text-ink-subtle block text-xs">
                Suma por proyecto, no meses de calendario
              </span>
            </dd>
          </div>
          <div>
            <dt className="eyebrow text-ink-subtle">Nivel derivado</dt>
            <dd className="mt-2 text-sm">
              {formatLevel(technology.level)}
              <span className="text-ink-subtle block text-xs">
                {describeLevel(technology.level)}
              </span>
            </dd>
          </div>
        </dl>

        {technology.note ? (
          <p className="text-ink-muted border-line mt-6 border-t pt-4 text-sm">
            {technology.note}
          </p>
        ) : null}

        <h4 className="eyebrow text-ink-subtle border-line mt-6 border-t pt-4">
          {formatProjectCount(technology.projectCount)}
        </h4>
        <ul className="mt-3 space-y-2">
          {projects.map((project) => (
            <li key={project.id} className="flex flex-wrap items-baseline justify-between gap-2">
              <span className="text-sm">
                {project.name}
                <span className="text-ink-subtle"> · {project.company}</span>
              </span>
              <span className="text-ink-subtle font-mono text-[0.6875rem]">
                {formatPeriod(project.period)}
              </span>
            </li>
          ))}
        </ul>

        {technology.precision === 'approximate' ? (
          <p className="text-ink-subtle mt-5 font-mono text-[0.6875rem]">
            Estimación aproximada: el periodo proviene del puesto, no del proyecto.
          </p>
        ) : null}
      </div>
    </li>
  );
}
