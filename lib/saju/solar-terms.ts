import { MONTH_START_TERMS, SOLAR_TERMS } from "./constants";

const TERM_INFO = [
  0, 21208, 42467, 63836, 85337, 107014, 128867, 150921, 173149, 195551,
  218072, 240693, 263343, 285989, 308563, 331033, 353350, 375494, 397447,
  419210, 440795, 462224, 483532, 504758,
];

export function getSolarTermDate(year: number, termIndex: number): Date {
  const ms =
    31556925974.7 * (year - 1900) +
    TERM_INFO[termIndex] * 60000 +
    Date.UTC(1900, 0, 6, 2, 5);
  const beijing = new Date(ms);
  return new Date(beijing.getTime() + 60 * 60 * 1000);
}

export function getSolarTermByName(year: number, name: string): Date {
  const index = SOLAR_TERMS.indexOf(name as (typeof SOLAR_TERMS)[number]);
  if (index === -1) throw new Error(`Unknown solar term: ${name}`);
  return getSolarTermDate(year, index);
}

export function getIpchun(year: number): Date {
  return getSolarTermByName(year, "입춘");
}

export function getMonthStartTermDates(
  year: number
): { name: string; date: Date }[] {
  return MONTH_START_TERMS.map((name) => ({
    name,
    date: getSolarTermByName(year, name),
  }));
}

export function findPreviousMonthTerm(
  birthDate: Date
): { name: string; date: Date; year: number } {
  const year = birthDate.getFullYear();
  const candidates: { name: string; date: Date; year: number }[] = [];

  for (const y of [year - 1, year, year + 1]) {
    for (const name of MONTH_START_TERMS) {
      candidates.push({ name, date: getSolarTermByName(y, name), year: y });
    }
  }

  const previous = candidates
    .filter((c) => c.date.getTime() <= birthDate.getTime())
    .sort((a, b) => b.date.getTime() - a.date.getTime())[0];

  if (!previous) {
    return {
      name: "소한",
      date: getSolarTermByName(year - 1, "소한"),
      year: year - 1,
    };
  }
  return previous;
}

export function findAdjacentTerms(birthDate: Date): {
  previous: { name: string; date: Date };
  next: { name: string; date: Date };
} {
  const year = birthDate.getFullYear();
  const candidates: { name: string; date: Date }[] = [];

  for (const y of [year - 1, year, year + 1]) {
    for (const name of SOLAR_TERMS) {
      candidates.push({ name, date: getSolarTermByName(y, name) });
    }
  }

  candidates.sort((a, b) => a.date.getTime() - b.date.getTime());

  let previous = candidates[0];
  let next = candidates[candidates.length - 1];

  for (let i = 0; i < candidates.length; i++) {
    if (candidates[i].date.getTime() <= birthDate.getTime()) {
      previous = candidates[i];
      next = candidates[i + 1] ?? candidates[candidates.length - 1];
    }
  }

  return { previous, next };
}

export function toJulianDayNumber(date: Date): number {
  const y = date.getFullYear();
  const m = date.getMonth() + 1;
  const d = date.getDate();
  const a = Math.floor((14 - m) / 12);
  const y2 = y + 4800 - a;
  const m2 = m + 12 * a - 3;
  return (
    d +
    Math.floor((153 * m2 + 2) / 5) +
    365 * y2 +
    Math.floor(y2 / 4) -
    Math.floor(y2 / 100) +
    Math.floor(y2 / 400) -
    32045
  );
}
