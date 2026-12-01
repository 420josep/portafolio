/**
 * Texto de la metodología de cálculo. Se publica en la página de skills para
 * que cualquiera pueda auditar de dónde sale cada cifra.
 */
export const METHODOLOGY_RULES: readonly { readonly title: string; readonly body: string }[] = [
  {
    title: 'Unión de intervalos',
    body: 'Los meses se calculan uniendo los periodos de uso. Si una tecnología se usó en tres proyectos simultáneos, ese mes cuenta una sola vez.',
  },
  {
    title: 'Esfuerzo aparte',
    body: 'La suma de meses por proyecto se muestra como esfuerzo acumulado y nunca se presenta como años de experiencia de calendario.',
  },
  {
    title: 'Periodos aproximados',
    body: 'El CV detalla fechas por puesto, no por proyecto. Cada proyecto hereda el periodo de su empresa y queda marcado como aproximado.',
  },
  {
    title: 'Conocimiento declarado',
    body: 'Las tecnologías del CV sin proyectos con fechas se listan como conocimiento declarado, con cero meses, en lugar de recibir una estimación.',
  },
];

export const LEVEL_CRITERIA =
  'El nivel se deriva únicamente de los datos: núcleo (36 meses o más en 3 proyectos o más), avanzada (18 meses o más en 2 proyectos o más), intermedia (6 meses o más) e inicial (menos de 6 meses).';
