import type { BirthInput, ManseryeokData, TenGodEntry } from "@/lib/types/manseryeok";
import {
  HIDDEN_STEMS,
  getTenGod,
  type EarthlyBranch,
  type HeavenlyStem,
} from "./constants";
import { calculateFourPillars } from "./pillars";
import { calculateRelationships } from "./relations";
import {
  calculateFiveElements,
  calculateStrength,
  calculateUsefulElements,
} from "./strength";
import { calculateTwelveStages } from "./twelve-stages";
import {
  calculateDaeun,
  calculateDaeunDirection,
  calculateSeun,
} from "./luck";

function buildTenGods(
  fourPillars: ManseryeokData["fourPillars"],
  dayStem: HeavenlyStem
): TenGodEntry[] {
  const entries: TenGodEntry[] = [];
  const pillarMap: {
    pillar: TenGodEntry["pillar"];
    stem: string;
    branch: EarthlyBranch;
  }[] = [
    {
      pillar: "year",
      stem: fourPillars.year.heavenlyStem,
      branch: fourPillars.year.earthlyBranch as EarthlyBranch,
    },
    {
      pillar: "month",
      stem: fourPillars.month.heavenlyStem,
      branch: fourPillars.month.earthlyBranch as EarthlyBranch,
    },
    {
      pillar: "day",
      stem: fourPillars.day.heavenlyStem,
      branch: fourPillars.day.earthlyBranch as EarthlyBranch,
    },
  ];

  if (fourPillars.hour) {
    pillarMap.push({
      pillar: "hour",
      stem: fourPillars.hour.heavenlyStem,
      branch: fourPillars.hour.earthlyBranch as EarthlyBranch,
    });
  }

  for (const item of pillarMap) {
    if (item.pillar !== "day") {
      entries.push({
        target: item.stem,
        pillar: item.pillar,
        tenGod: getTenGod(dayStem, item.stem as HeavenlyStem),
      });
    }
    const hidden = HIDDEN_STEMS[item.branch] ?? [];
    for (const h of hidden) {
      entries.push({
        target: h,
        pillar: "hidden",
        tenGod: getTenGod(dayStem, h),
      });
    }
  }

  return entries;
}

function buildHiddenStems(
  fourPillars: ManseryeokData["fourPillars"]
): Record<string, string[]> {
  const result: Record<string, string[]> = {};
  const branches = [
    ["year", fourPillars.year.earthlyBranch],
    ["month", fourPillars.month.earthlyBranch],
    ["day", fourPillars.day.earthlyBranch],
    ...(fourPillars.hour ? [["hour", fourPillars.hour.earthlyBranch]] : []),
  ] as [string, EarthlyBranch][];

  for (const [key, branch] of branches) {
    result[key] = HIDDEN_STEMS[branch] ?? [];
  }
  return result;
}

export function calculateManseryeok(input: BirthInput): ManseryeokData {
  const { birthDateTime, year, month, day, hour } = calculateFourPillars(input);
  const dayStem = day.heavenlyStem as HeavenlyStem;

  const fourPillars = {
    year,
    month,
    day,
    hour,
  };

  const fiveElements = calculateFiveElements(fourPillars);
  const strength = calculateStrength(fourPillars, dayStem);
  const usefulElements = calculateUsefulElements(
    dayStem,
    strength.classification
  );
  const direction = calculateDaeunDirection(
    input,
    year.heavenlyStem as HeavenlyStem
  );

  return {
    userInput: input,
    fourPillars,
    dayMaster: {
      stem: dayStem,
      element: day.stemElement,
      yinYang: day.stemYinYang,
    },
    fiveElements,
    hiddenStems: buildHiddenStems(fourPillars),
    tenGods: buildTenGods(fourPillars, dayStem),
    twelveStages: calculateTwelveStages(fourPillars, dayStem),
    relationships: calculateRelationships(fourPillars),
    strength,
    usefulElements,
    luckCycles: {
      daeun: calculateDaeun(birthDateTime, fourPillars, direction),
      seun: calculateSeun(birthDateTime),
      direction,
    },
  };
}
