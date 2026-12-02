/**
 * URL segment for a company name. Accents are stripped rather than encoded so
 * the address stays readable and typable: "Interrapidísimo" would otherwise
 * reach the browser bar as a run of percent escapes.
 */
export function toSlug(value: string): string {
  return value
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}
