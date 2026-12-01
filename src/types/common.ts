/** Calendar month in reduced ISO format, for example `2024-01`. */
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

/** Whether a period is literal in the CV or derived from another data point. */
export type PeriodPrecision = 'exact' | 'approximate';

export interface Period {
  readonly start: YearMonth;
  /** `present` leaves the period open; it resolves against the reference month. */
  readonly end: YearMonth | 'present';
  readonly precision: PeriodPrecision;
  /** Where the date comes from when the CV does not state it literally. */
  readonly note?: string;
}

/** Closed interval expressed in absolute month indexes (year * 12 + month). */
export interface MonthInterval {
  readonly start: number;
  readonly end: number;
}
