import type { BirthInput, DaeunEntry, SeunEntry } from "@/lib/types/manseryeok";
import { findAdjacentTerms, getIpchun } from "./solar-terms";
import {
  BASE_YEAR_INDEX,
  mod,
  sexagenaryFromIndex,
  sexagenaryIndex,
  type HeavenlyStem,
} from "./constants";
import type { FourPillars } from "@/lib/types/manseryeok";
import { isYangYear } from "./pillars";

function msToAgeParts(ms: number): { years: number; months: number; days: number } {
  const totalDays = ms / (1000 * 60 * 60 * 24);
  const years = Math.floor(totalDays / 3);
  const remainderDays = totalDays % 3;
  const months = Math.floor(remainderDays * 4);
  const days = Math.floor((remainderDays * 4 - months) * 30);
  return { years, months, days };
}

export function calculateDaeunStartAge(birthDateTime: Date, forward: boolean) {
  const { previous, next } = findAdjacentTerms(birthDateTime);
  const diff = forward
    ? next.date.getTime() - birthDateTime.getTime()
    : birthDateTime.getTime() - previous.date.getTime();
  return msToAgeParts(Math.max(diff, 0));
}

export function calculateDaeunDirection(
  input: BirthInput,
  yearStem: HeavenlyStem
): "순행" | "역행" {
  const yangYear = isYangYear(yearStem);
  const male = input.gender === "male";
  if ((yangYear && male) || (!yangYear && !male)) return "순행";
  return "역행";
}

export function calculateDaeun(
  birthDateTime: Date,
  fourPillars: FourPillars,
  direction: "순행" | "역행"
): DaeunEntry[] {
  const monthStem = fourPillars.month.heavenlyStem as HeavenlyStem;
  const monthBranch = fourPillars.month.earthlyBranch;
  const startIndex = sexagenaryIndex(monthStem, monthBranch as never);
  const startAge = calculateDaeunStartAge(
    birthDateTime,
    direction === "순행"
  );

  const entries: DaeunEntry[] = [];
  for (let i = 1; i <= 8; i++) {
    const offset = direction === "순행" ? i : -i;
    const idx = mod(startIndex + offset, 60);
    const { stem, branch } = sexagenaryFromIndex(idx);
    entries.push({
      index: i,
      stem,
      branch,
      startAge: startAge.years + (i - 1) * 10,
      startDate: `${startAge.years + (i - 1) * 10}세`,
    });
  }
  return entries;
}

export function calculateSeun(
  birthDateTime: Date,
  count = 10
): SeunEntry[] {
  const currentYear = new Date().getFullYear();
  const entries: SeunEntry[] = [];

  for (let y = currentYear; y < currentYear + count; y++) {
    const ipchun = getIpchun(y);
    const ref = new Date();
    let seunYear = y;
    if (ref.getTime() < ipchun.getTime() && y === currentYear) {
      seunYear = y - 1;
    }
    const index = mod(seunYear - BASE_YEAR_INDEX, 60);
    const { stem, branch } = sexagenaryFromIndex(index);
    entries.push({ year: y, stem, branch });
  }

  return entries;
}
