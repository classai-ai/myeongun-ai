import type { FourPillars, TwelveStageEntry } from "@/lib/types/manseryeok";
import {
  EARTHLY_BRANCHES,
  TWELVE_STAGES,
  TWELVE_STAGE_START,
  branchIndex,
  mod,
  type EarthlyBranch,
  type HeavenlyStem,
} from "./constants";

export function getTwelveStage(
  dayStem: HeavenlyStem,
  branch: EarthlyBranch
): string {
  const startBranch = TWELVE_STAGE_START[dayStem];
  const offset = mod(branchIndex(branch) - branchIndex(startBranch), 12);
  return TWELVE_STAGES[offset];
}

export function calculateTwelveStages(
  fourPillars: FourPillars,
  dayStem: HeavenlyStem
): TwelveStageEntry[] {
  const entries: TwelveStageEntry[] = [];
  const mapping: { pillar: TwelveStageEntry["pillar"]; branch: EarthlyBranch }[] =
    [
      { pillar: "year", branch: fourPillars.year.earthlyBranch as EarthlyBranch },
      {
        pillar: "month",
        branch: fourPillars.month.earthlyBranch as EarthlyBranch,
      },
      { pillar: "day", branch: fourPillars.day.earthlyBranch as EarthlyBranch },
    ];

  if (fourPillars.hour) {
    mapping.push({
      pillar: "hour",
      branch: fourPillars.hour.earthlyBranch as EarthlyBranch,
    });
  }

  for (const item of mapping) {
    entries.push({
      branch: item.branch,
      pillar: item.pillar,
      stage: getTwelveStage(dayStem, item.branch),
    });
  }

  return entries;
}

export { EARTHLY_BRANCHES };
