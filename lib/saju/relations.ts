import type { FourPillars, RelationshipEntry } from "@/lib/types/manseryeok";
import {
  EARTHLY_CLASHES,
  EARTHLY_DESTRUCTIONS,
  EARTHLY_HARMS,
  EARTHLY_SIX_COMBINATIONS,
  EARTHLY_TRIPLE_COMBINATIONS,
  HEAVENLY_COMBINATIONS,
  type EarthlyBranch,
  type HeavenlyStem,
} from "./constants";

function pairKey(a: string, b: string): string {
  return [a, b].sort().join("-");
}

function findPairs<T extends readonly [string, string]>(
  items: readonly T[],
  members: string[]
): RelationshipEntry[] {
  const found: RelationshipEntry[] = [];
  const set = new Set(members);

  for (const [a, b] of items) {
    if (set.has(a) && set.has(b)) {
      found.push({
        type: "pair",
        members: [a, b],
        description: `${a}·${b}`,
      });
    }
  }
  return found;
}

function findTripleCombinations(
  branches: EarthlyBranch[]
): RelationshipEntry[] {
  const found: RelationshipEntry[] = [];
  const set = new Set(branches);

  for (const combo of EARTHLY_TRIPLE_COMBINATIONS) {
    const matched = combo.filter((b) => set.has(b));
    if (matched.length >= 2) {
      found.push({
        type: "triple",
        members: matched,
        description: `${matched.join("·")} 삼합`,
      });
    }
  }
  return found;
}

export function calculateRelationships(fourPillars: FourPillars) {
  const stems: HeavenlyStem[] = [
    fourPillars.year.heavenlyStem,
    fourPillars.month.heavenlyStem,
    fourPillars.day.heavenlyStem,
    ...(fourPillars.hour ? [fourPillars.hour.heavenlyStem] : []),
  ] as HeavenlyStem[];

  const branches: EarthlyBranch[] = [
    fourPillars.year.earthlyBranch,
    fourPillars.month.earthlyBranch,
    fourPillars.day.earthlyBranch,
    ...(fourPillars.hour ? [fourPillars.hour.earthlyBranch] : []),
  ] as EarthlyBranch[];

  const combinations: RelationshipEntry[] = [
    ...findPairs(HEAVENLY_COMBINATIONS, stems),
    ...findPairs(EARTHLY_SIX_COMBINATIONS, branches),
  ];

  const clashes = findPairs(EARTHLY_CLASHES, branches);
  const harms = findPairs(EARTHLY_HARMS, branches);
  const destructions = findPairs(EARTHLY_DESTRUCTIONS, branches);
  const tripleCombinations = findTripleCombinations(branches);

  const punishments: RelationshipEntry[] = [];
  const branchCounts = branches.reduce<Record<string, number>>((acc, b) => {
    acc[b] = (acc[b] ?? 0) + 1;
    return acc;
  }, {});

  if (
    branches.includes("인") &&
    branches.includes("사") &&
    branches.includes("신")
  ) {
    punishments.push({
      type: "punishment",
      members: ["인", "사", "신"],
      description: "인·사·신 삼형",
    });
  }
  if (
    branches.includes("축") &&
    branches.includes("술") &&
    branches.includes("미")
  ) {
    punishments.push({
      type: "punishment",
      members: ["축", "술", "미"],
      description: "축·술·미 삼형",
    });
  }
  if (branches.includes("자") && branches.includes("묘")) {
    punishments.push({
      type: "punishment",
      members: ["자", "묘"],
      description: "자·묘 형",
    });
  }
  for (const [branch, count] of Object.entries(branchCounts)) {
    if (count >= 2 && ["진", "오", "유", "해"].includes(branch)) {
      punishments.push({
        type: "self-punishment",
        members: [branch, branch],
        description: `${branch} 자형`,
      });
    }
  }

  return {
    combinations,
    clashes,
    punishments,
    harms,
    destructions,
    tripleCombinations,
  };
}

export { pairKey };
