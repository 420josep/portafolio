/**
 * Tokens de movimiento compartidos. Centralizarlos evita que cada componente
 * invente duraciones y mantiene las transiciones coherentes en todo el sitio.
 */
export const DURATION = {
  instant: 0.12,
  fast: 0.22,
  base: 0.4,
  slow: 0.7,
} as const;

export const EASE = {
  editorial: [0.22, 1, 0.36, 1],
  exit: [0.4, 0, 1, 1],
} as const;

/** Desplazamiento vertical por defecto de las entradas al hacer scroll. */
export const REVEAL_OFFSET = 18;

/** Retardo entre hijos de una lista animada en cascada. */
export const STAGGER = 0.06;
