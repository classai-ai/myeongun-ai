import type { BirthInput, Pillar } from "@/lib/types/manseryeok";
import { parseBirthDate, resolveBirthDateTime } from "./calendar";
import {
  BASE_YEAR_INDEX,
  BRANCH_INFO,
  HEAVENLY_STEMS,
  MONTH_BRANCHES,
  MONTH_START_TERMS,
  MONTH_STEM_START,
  HOUR_STEM_START,
  REFERENCE_JDN,
  STEM_INFO,
  YANG_STEMS,
  branchIndex,
  mod,
  sexagenaryFromIndex,
  stemIndex,
  type EarthlyBranch,
  type HeavenlyStem,
} from "./constants";
import {
  findPreviousMonthTerm,
  getIpchun,
  toJulianDayNumber,
} from "./solar-terms";

function createPillar(stem: HeavenlyStem, branch: EarthlyBranch): Pillar {
  const stemInfo = STEM_INFO[stem];
  const branchInfo = BRANCH_INFO[branch];
  return {
    heavenlyStem: stem,
    earthlyBranch: branch,
    stemElement: stemInfo.element,
    stemYinYang: stemInfo.yinYang,
    branchElement: branchInfo.element,
  };
}

function getHourBranch(hour: number): EarthlyBranch {
  if (hour >= 23 || hour < 1) return "자";
  if (hour < 3) return "축";
  if (hour < 5) return "인";
  if (hour < 7) return "묘";
  if (hour < 9) return "진";
  if (hour < 11) return "사";
  if (hour < 13) return "오";
  if (hour < 15) return "미";
  if (hour < 17) return "신";
  if (hour < 19) return "유";
  if (hour < 21) return "술";
  return "해";
}

function getDayPillarDate(birthDateTime: Date): Date {
  const hour = birthDateTime.getHours();
  if (hour >= 23) {
    const next = new Date(birthDateTime);
    next.setDate(next.getDate() + 1);
    return new Date(next.getFullYear(), next.getMonth(), next.getDate());
  }
  return new Date(
    birthDateTime.getFullYear(),
    birthDateTime.getMonth(),
    birthDateTime.getDate()
  );
}

export function calculateYearPillar(birthDateTime: Date): Pillar {
  const year = birthDateTime.getFullYear();
  const ipchun = getIpchun(year);
  let sajuYear = year;
  if (birthDateTime.getTime() < ipchun.getTime()) {
    sajuYear = year - 1;
  }
  const index = mod(sajuYear - BASE_YEAR_INDEX, 60);
  const { stem, branch } = sexagenaryFromIndex(index);
  return createPillar(stem, branch);
}

export function calculateMonthPillar(
  birthDateTime: Date,
  yearStem: HeavenlyStem
): Pillar {
  const term = findPreviousMonthTerm(birthDateTime);
  const termIndex = MONTH_START_TERMS.indexOf(
    term.name as (typeof MONTH_START_TERMS)[number]
  );
  const monthBranch = MONTH_BRANCHES[termIndex >= 0 ? termIndex : 0];

  const hanja = STEM_INFO[yearStem].hanja;
  const monthStartStem = MONTH_STEM_START[hanja] ?? "병";
  const branchOffset = mod(branchIndex(monthBranch) - branchIndex("인"), 12);
  const monthStem = HEAVENLY_STEMS[mod(stemIndex(monthStartStem) + branchOffset, 10)];

  return createPillar(monthStem, monthBranch);
}

export function calculateDayPillar(birthDateTime: Date): Pillar {
  const dayDate = getDayPillarDate(birthDateTime);
  const jdn = toJulianDayNumber(dayDate);
  const index = mod(jdn - REFERENCE_JDN, 60);
  const { stem, branch } = sexagenaryFromIndex(index);
  return createPillar(stem, branch);
}

export function calculateHourPillar(
  birthDateTime: Date,
  dayStem: HeavenlyStem
): Pillar {
  const hourBranch = getHourBranch(birthDateTime.getHours());
  const hourStartStem = HOUR_STEM_START[STEM_INFO[dayStem].hanja] ?? "갑";
  const branchOffset = mod(branchIndex(hourBranch) - branchIndex("자"), 12);
  const hourStem =
    HEAVENLY_STEMS[mod(stemIndex(hourStartStem) + branchOffset, 10)];

  return createPillar(hourStem, hourBranch);
}

export function calculateFourPillars(input: BirthInput) {
  const birthDateTime = resolveBirthDateTime(input);

  if (!birthDateTime) {
    const { year, month, day } = parseBirthDate(input);
    const fallback = new Date(year, month - 1, day, 12, 0, 0, 0);
    const yearPillar = calculateYearPillar(fallback);
    const monthPillar = calculateMonthPillar(
      fallback,
      yearPillar.heavenlyStem as HeavenlyStem
    );
    const dayPillar = calculateDayPillar(fallback);
    return {
      birthDateTime: fallback,
      year: yearPillar,
      month: monthPillar,
      day: dayPillar,
      hour: null,
    };
  }

  const year = calculateYearPillar(birthDateTime);
  const month = calculateMonthPillar(
    birthDateTime,
    year.heavenlyStem as HeavenlyStem
  );
  const day = calculateDayPillar(birthDateTime);
  const hour = calculateHourPillar(
    birthDateTime,
    day.heavenlyStem as HeavenlyStem
  );

  return { birthDateTime, year, month, day, hour };
}

export function isYangYear(stem: HeavenlyStem): boolean {
  return YANG_STEMS.includes(stem);
}

export { getTenGod } from "./constants";
