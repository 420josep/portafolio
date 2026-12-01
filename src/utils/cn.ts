export type ClassValue = string | false | null | undefined;

/** Concatena clases condicionales sin arrastrar una dependencia externa. */
export function cn(...values: readonly ClassValue[]): string {
  return values.filter((value): value is string => Boolean(value)).join(' ');
}
