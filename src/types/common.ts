/** Mes del calendario en formato ISO reducido, por ejemplo `2024-01`. */
export type Month =
  | '01'
  | '02'
  | '03'
  | '04'
  | '05'
  | '06'
  | '07'
  | '08'
  | '09'
  | '10'
  | '11'
  | '12';

export type YearMonth = `${number}-${Month}`;

/** Marca si un periodo proviene del CV de forma literal o si se derivó de otro dato. */
export type PeriodPrecision = 'exact' | 'approximate';

export interface Period {
  readonly start: YearMonth;
  /** `present` deja el periodo abierto y se resuelve contra el mes de referencia. */
  readonly end: YearMonth | 'present';
  readonly precision: PeriodPrecision;
  /** Origen del dato cuando la fecha no aparece literal en el CV. */
  readonly note?: string;
}

/** Intervalo cerrado expresado en índices de mes absolutos (año * 12 + mes). */
export interface MonthInterval {
  readonly start: number;
  readonly end: number;
}
