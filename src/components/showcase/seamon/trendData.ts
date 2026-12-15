/**
 * Tawi-Tawi sea surface temperature, as SEAmon's Trend Detective shows it
 * (https://seamon.seagis.app, "Is the sea getting warmer?" for Tawi-Tawi).
 *
 * `yearly` and the trend are read off that chart: one average per complete year, NASA MUR SST.
 * The monthly points drawn in the demo's first step are NOT real: they are built from the yearly
 * values with the seasonal cycle SEAmon reports (highest in May, lowest in February) and a fixed
 * seed, only to show what the raw series looks like. The page says so.
 */

export const FIRST_YEAR = 2003;
export const LAST_YEAR = 2024;

/** Yearly average sea surface temperature, °C, 2003 onward. */
export const yearly = [
  28.76, 28.74, 28.9, 28.9, 28.84, 28.95, 29.0, 29.32, 28.93, 29.17, 29.33, 29.03, 28.85, 29.32, 29.22, 29.19,
  29.05, 29.44, 29.33, 29.24,
].map((t, i) => ({ year: FIRST_YEAR + i, t }));

/** Sen's slope trend line across 2003–2024, and its rate with the 95% confidence interval. */
export const trend = {
  from: 28.82,
  to: 29.41,
  perDecade: 0.28,
  ciLow: 0.17,
  ciHigh: 0.38,
  p: "< 0.001",
  rise: 0.59,
};

/** Size of the seasonal swing, from SEAmon's "every year" line: May high 29.68 °C, Feb low 28.14 °C. */
const SEASON_HIGH = 29.68;
const SEASON_LOW = 28.14;

function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 1664525 + 1013904223) % 4294967296;
    return s / 4294967296;
  };
}

/** Illustrative monthly points: the year's average plus the season, plus a little noise. */
export const monthly = (() => {
  const rand = seeded(7);
  const amp = (SEASON_HIGH - SEASON_LOW) / 2;
  return yearly.flatMap(({ year, t }) =>
    Array.from({ length: 12 }, (_, m) => {
      // A smooth yearly wave that peaks in May (month 4); close enough to show the seasons.
      const season = Math.cos(((m - 4) / 12) * Math.PI * 2) * amp;
      return { year, month: m, t: t + season + (rand() - 0.5) * 0.35 };
    }),
  );
})();
