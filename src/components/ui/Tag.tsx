import type { ReactNode } from 'react';

import { cn } from '@/utils/cn';

interface TagProps {
  readonly children: ReactNode;
  readonly tone?: 'default' | 'muted' | 'accent';
  readonly className?: string;
}

const TONES = {
  default: 'border-line-strong text-ink',
  muted: 'border-line text-ink-subtle',
  accent: 'border-clay/40 text-clay',
} as const;

export function Tag({ children, tone = 'default', className }: TagProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full border px-3 py-1 font-mono text-[0.6875rem] tracking-[0.08em] uppercase',
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
