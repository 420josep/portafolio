import { ArrowUpRight } from 'lucide-react';
import type { ReactNode } from 'react';
import { Link } from 'react-router';

import { cn } from '@/utils/cn';

type Variant = 'solid' | 'outline' | 'inline';

const VARIANTS = {
  solid:
    'bg-petrol text-ink-inverse hover:bg-petrol-deep inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-medium transition-colors duration-200',
  outline:
    'border-line-strong text-ink hover:border-ink hover:bg-canvas-raised inline-flex items-center gap-2 rounded-full border px-6 py-3 text-sm font-medium transition-colors duration-200',
  inline:
    'text-ink hover:text-clay group inline-flex items-center gap-1.5 text-sm font-medium transition-colors duration-200',
} as const;

interface CommonProps {
  readonly children: ReactNode;
  readonly variant?: Variant;
  readonly className?: string;
  readonly showIcon?: boolean;
}

interface InternalProps extends CommonProps {
  readonly to: string;
  readonly href?: never;
}

interface ExternalProps extends CommonProps {
  readonly href: string;
  readonly to?: never;
}

function Icon({ show }: { readonly show: boolean }) {
  if (!show) {
    return null;
  }

  return (
    <ArrowUpRight
      aria-hidden="true"
      className="size-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  );
}

/** Enlace de acción interno (React Router) o externo, con el mismo lenguaje visual. */
export function ActionLink(props: InternalProps | ExternalProps) {
  const { children, variant = 'solid', className, showIcon = true } = props;
  const classes = cn('group', VARIANTS[variant], className);

  if (props.to !== undefined) {
    return (
      <Link to={props.to} className={classes}>
        {children}
        <Icon show={showIcon} />
      </Link>
    );
  }

  const isExternal = /^(https?:|mailto:|tel:)/.test(props.href);

  return (
    <a
      href={props.href}
      className={classes}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
    >
      {children}
      <Icon show={showIcon} />
    </a>
  );
}
