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

export type EaseTuple = [number, number, number, number];

/** Curva principal: entrada rápida y salida larga, típica del movimiento editorial. */
export const EASE_EDITORIAL: EaseTuple = [0.22, 1, 0.36, 1];
export const EASE_EXIT: EaseTuple = [0.4, 0, 1, 1];

/** Desplazamiento vertical por defecto de las entradas al hacer scroll. */
export const REVEAL_OFFSET = 18;

/** Retardo entre hijos de una lista animada en cascada. */
export const STAGGER = 0.06;
