import { motion, useReducedMotion } from 'motion/react';
import type { ReactNode } from 'react';

import { DURATION, EASE_EDITORIAL, REVEAL_OFFSET } from '@/constants/motion';

interface RevealProps {
  readonly children: ReactNode;
  readonly delay?: number;
  readonly className?: string;
}

/**
 * Entrada sutil al aparecer en pantalla. Cuando el sistema pide movimiento
 * reducido, el contenido se renderiza sin animación en lugar de atenuarse.
 */
export function Reveal({ children, delay = 0, className }: RevealProps) {
  const prefersReducedMotion = useReducedMotion();

  if (prefersReducedMotion) {
    return <div className={className}>{children}</div>;
  }

  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: REVEAL_OFFSET }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-12% 0px' }}
      transition={{ duration: DURATION.base, ease: EASE_EDITORIAL, delay }}
    >
      {children}
    </motion.div>
  );
}
