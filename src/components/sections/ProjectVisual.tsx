import type { Project, ProjectKind } from '@/types';
import { cn } from '@/utils/cn';

const TONES = {
  petrol: 'bg-petrol',
  olive: 'bg-olive',
  clay: 'bg-clay',
  ink: 'bg-ink',
} as const;

const KIND_LABELS: Record<ProjectKind, string> = {
  mobile: 'Aplicación móvil',
  web: 'Aplicación web',
  library: 'Librería',
  infrastructure: 'Infraestructura',
  integration: 'Integración',
};

interface ProjectVisualProps {
  readonly project: Project;
  readonly className?: string;
}

/**
 * Representación visual construida con CSS. No se usan capturas ni imágenes de
 * archivo: el proyecto se identifica con su monograma, su tipo y su periodo,
 * de modo que nada en la página sugiera un producto que no existe.
 */
export function ProjectVisual({ project, className }: ProjectVisualProps) {
  return (
    <div
      className={cn(
        'text-ink-inverse relative isolate aspect-[4/3] w-full overflow-hidden rounded-sm',
        TONES[project.visual.tone],
        className,
      )}
    >
      {/* Pauta horizontal regular, como una hoja de registro de bodega. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-[0.18]"
        style={{
          backgroundImage:
            'repeating-linear-gradient(to bottom, currentColor 0 1px, transparent 1px 14px)',
        }}
      />

      <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <span className="eyebrow opacity-70">{KIND_LABELS[project.kind]}</span>
          <span className="font-mono text-[0.6875rem] opacity-70">
            {project.period.start.replace('-', '.')}
          </span>
        </div>

        <p className="font-display text-[clamp(3.5rem,9vw,6rem)] leading-none tracking-tight">
          {project.visual.monogram}
        </p>

        <div className="flex items-end justify-between gap-4">
          <span className="font-mono text-[0.6875rem] opacity-70">{project.visual.caption}</span>
          <span className="eyebrow opacity-70">{project.company}</span>
        </div>
      </div>
    </div>
  );
}
