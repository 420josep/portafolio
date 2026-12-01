/*
 * GitHub project pages serve the site from /<repo>/, so plain anchors written
 * as '/#section' would drop that prefix and leave the domain root. React
 * Router links go through its basename, but native anchors need the prefix
 * applied by hand.
 */
export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL;
  const prefix = base.endsWith('/') ? base.slice(0, -1) : base;
  const suffix = path.startsWith('/') ? path : `/${path}`;

  return `${prefix}${suffix}`;
}
