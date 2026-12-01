import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

interface SectionHeadingProps {
  readonly index: string;
  readonly title: string;
  readonly description?: ReactNode;
  readonly id?: string;
  readonly className?: string;
}

export function SectionHeading({
  index,
  title,
  description,
  id,
  className,
}: SectionHeadingProps) {
  return (
    <header className={cn('max-w-3xl', className)}>
      <p className="eyebrow text-ink-subtle flex items-center gap-3">
        <span aria-hidden="true" className="bg-line-strong inline-block h-px w-8" />
        {index}
      </p>
      <h2 id={id} className="text-display-md mt-5">
        {title}
      </h2>
      {description ? <p className="text-ink-muted mt-5 text-lg">{description}</p> : null}
    </header>
  );
}
