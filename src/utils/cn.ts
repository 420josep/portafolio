export type ClassValue = string | false | null | undefined;

/** Joins conditional class names without pulling in an external dependency. */
export function cn(...values: readonly ClassValue[]): string {
  return values.filter((value): value is string => Boolean(value)).join(' ');
}
