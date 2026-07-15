import type { Element, FourPillars, StrengthClass } from "@/lib/types/manseryeok";
import {
  BRANCH_INFO,
  ELEMENT_CONTROLS,
  ELEMENT_GENERATES,
  HIDDEN_STEMS,
  STEM_INFO,
  type EarthlyBranch,
  type HeavenlyStem,
} from "./constants";

export function calculateFiveElements(fourPillars: FourPillars) {
  const counts: Record<Element, number> = {
    wood: 0,
    fire: 0,
    earth: 0,
    metal: 0,
    water: 0,
  };

  const pillars = [
    fourPillars.year,
    fourPillars.month,
    fourPillars.day,
    fourPillars.hour,
  ].filter(Boolean);

  for (const pillar of pillars) {
    if (!pillar) continue;
    counts[pillar.stemElement]++;
    counts[pillar.branchElement]++;
    const hidden = HIDDEN_STEMS[pillar.earthlyBranch as EarthlyBranch] ?? [];
    for (const stem of hidden) {
      counts[STEM_INFO[stem].element] += 0.3;
    }
  }

  return counts;
}

export function calculateStrength(
  fourPillars: FourPillars,
  dayStem: HeavenlyStem
): { classification: StrengthClass; evidence: string[] } {
  const dayElement = STEM_INFO[dayStem].element;
  const monthBranch = fourPillars.month.earthlyBranch as EarthlyBranch;
  const monthElement = BRANCH_INFO[monthBranch].element;

  let score = 0;
  const evidence: string[] = [];

  const generating = Object.entries(ELEMENT_GENERATES).find(
    ([, v]) => v === dayElement
  )?.[0] as Element | undefined;
  const controlling = ELEMENT_CONTROLS[dayElement];

  if (monthElement === dayElement) {
    score += 2;
    evidence.push("월지에서 일간과 같은 오행을 득함");
  } else if (generating === monthElement) {
    score += 1.5;
    evidence.push("월지에서 일간을 생하는 오행을 득함");
  } else if (controlling === monthElement) {
    score -= 1.5;
    evidence.push("월지에서 일간을 극하는 오행이 강함");
  }

  const stems = [
    fourPillars.year.heavenlyStem,
    fourPillars.month.heavenlyStem,
    fourPillars.day.heavenlyStem,
    fourPillars.hour?.heavenlyStem,
  ].filter(Boolean) as HeavenlyStem[];

  for (const stem of stems) {
    if (stem === dayStem) continue;
    const el = STEM_INFO[stem].element;
    if (el === dayElement) score += 0.5;
    if (ELEMENT_GENERATES[el] === dayElement) score += 0.3;
    if (ELEMENT_CONTROLS[el] === dayElement) score -= 0.3;
    if (ELEMENT_CONTROLS[dayElement] === el) score -= 0.5;
  }

  let classification: StrengthClass = "중화";
  if (score >= 1.5) classification = "신강";
  else if (score <= -1) classification = "신약";

  evidence.push(`득령·통근 점수: ${score.toFixed(1)}`);
  return { classification, evidence };
}

export function calculateUsefulElements(
  dayStem: HeavenlyStem,
  classification: StrengthClass
): {
  yongsin: Element;
  heesin: Element;
  gisin: Element;
  confidence: "low" | "medium";
} {
  const dayElement = STEM_INFO[dayStem].element;

  if (classification === "신강") {
    const yongsin =
      ELEMENT_CONTROLS[dayElement] ??
      (Object.entries(ELEMENT_CONTROLS).find(
        ([, v]) => v === dayElement
      )?.[0] as Element);
    const drain = ELEMENT_GENERATES[dayElement];
    return {
      yongsin: yongsin ?? "metal",
      heesin: drain,
      gisin: dayElement,
      confidence: "medium",
    };
  }

  if (classification === "신약") {
    const helper = Object.entries(ELEMENT_GENERATES).find(
      ([, v]) => v === dayElement
    )?.[0] as Element | undefined;
    return {
      yongsin: helper ?? dayElement,
      heesin: dayElement,
      gisin: ELEMENT_CONTROLS[dayElement],
      confidence: "medium",
    };
  }

  return {
    yongsin: dayElement,
    heesin: Object.entries(ELEMENT_GENERATES).find(
      ([, v]) => v === dayElement
    )?.[0] as Element,
    gisin: ELEMENT_CONTROLS[dayElement],
    confidence: "low",
  };
}
