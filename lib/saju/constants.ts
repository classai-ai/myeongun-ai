import type { Element, YinYang } from "@/lib/types/manseryeok";

export const HEAVENLY_STEMS = [
  "갑",
  "을",
  "병",
  "정",
  "무",
  "기",
  "경",
  "신",
  "임",
  "계",
] as const;

export const EARTHLY_BRANCHES = [
  "자",
  "축",
  "인",
  "묘",
  "진",
  "사",
  "오",
  "미",
  "신",
  "유",
  "술",
  "해",
] as const;

export type HeavenlyStem = (typeof HEAVENLY_STEMS)[number];
export type EarthlyBranch = (typeof EARTHLY_BRANCHES)[number];

export const STEM_INFO: Record<
  HeavenlyStem,
  { element: Element; yinYang: YinYang; hanja: string }
> = {
  갑: { element: "wood", yinYang: "yang", hanja: "甲" },
  을: { element: "wood", yinYang: "yin", hanja: "乙" },
  병: { element: "fire", yinYang: "yang", hanja: "丙" },
  정: { element: "fire", yinYang: "yin", hanja: "丁" },
  무: { element: "earth", yinYang: "yang", hanja: "戊" },
  기: { element: "earth", yinYang: "yin", hanja: "己" },
  경: { element: "metal", yinYang: "yang", hanja: "庚" },
  신: { element: "metal", yinYang: "yin", hanja: "辛" },
  임: { element: "water", yinYang: "yang", hanja: "壬" },
  계: { element: "water", yinYang: "yin", hanja: "癸" },
};

export const BRANCH_INFO: Record<
  EarthlyBranch,
  { element: Element; hanja: string }
> = {
  자: { element: "water", hanja: "子" },
  축: { element: "earth", hanja: "丑" },
  인: { element: "wood", hanja: "寅" },
  묘: { element: "wood", hanja: "卯" },
  진: { element: "earth", hanja: "辰" },
  사: { element: "fire", hanja: "巳" },
  오: { element: "fire", hanja: "午" },
  미: { element: "earth", hanja: "未" },
  신: { element: "metal", hanja: "申" },
  유: { element: "metal", hanja: "酉" },
  술: { element: "earth", hanja: "戌" },
  해: { element: "water", hanja: "亥" },
};

export const HIDDEN_STEMS: Record<EarthlyBranch, HeavenlyStem[]> = {
  자: ["계"],
  축: ["기", "계", "신"],
  인: ["갑", "병", "무"],
  묘: ["을"],
  진: ["무", "을", "계"],
  사: ["병", "무", "경"],
  오: ["정", "기"],
  미: ["기", "정", "을"],
  신: ["경", "임", "무"],
  유: ["신"],
  술: ["무", "신", "정"],
  해: ["임", "갑"],
};

export const MONTH_BRANCHES: EarthlyBranch[] = [
  "인",
  "묘",
  "진",
  "사",
  "오",
  "미",
  "신",
  "유",
  "술",
  "해",
  "자",
  "축",
];

export const SOLAR_TERMS = [
  "입춘",
  "우수",
  "경칩",
  "춘분",
  "청명",
  "곡우",
  "입하",
  "소만",
  "망종",
  "하지",
  "소서",
  "대서",
  "입추",
  "처서",
  "백로",
  "추분",
  "한로",
  "상강",
  "입동",
  "소설",
  "대설",
  "동지",
  "소한",
  "대한",
] as const;

export const MONTH_START_TERMS = [
  "입춘",
  "경칩",
  "청명",
  "입하",
  "망종",
  "소서",
  "입추",
  "백로",
  "한로",
  "입동",
  "대설",
  "소한",
] as const;

export const YANG_STEMS: HeavenlyStem[] = ["갑", "병", "무", "경", "임"];
export const YIN_STEMS: HeavenlyStem[] = ["을", "정", "기", "신", "계"];

export const MONTH_STEM_START: Record<string, HeavenlyStem> = {
  "甲": "병",
  "己": "병",
  "乙": "무",
  "庚": "무",
  "丙": "경",
  "辛": "경",
  "丁": "임",
  "壬": "임",
  "戊": "갑",
  "癸": "갑",
};

export const HOUR_STEM_START: Record<string, HeavenlyStem> = {
  "甲": "갑",
  "己": "갑",
  "乙": "병",
  "庚": "병",
  "丙": "무",
  "辛": "무",
  "丁": "경",
  "壬": "경",
  "戊": "임",
  "癸": "임",
};

export const ELEMENT_KO: Record<Element, string> = {
  wood: "목",
  fire: "화",
  earth: "토",
  metal: "금",
  water: "수",
};

export const ELEMENT_GENERATES: Record<Element, Element> = {
  wood: "fire",
  fire: "earth",
  earth: "metal",
  metal: "water",
  water: "wood",
};

export const ELEMENT_CONTROLS: Record<Element, Element> = {
  wood: "earth",
  fire: "metal",
  earth: "water",
  metal: "wood",
  water: "fire",
};

export const TWELVE_STAGES = [
  "장생",
  "목욕",
  "관대",
  "건록",
  "제왕",
  "쇠",
  "병",
  "사",
  "묘",
  "절",
  "태",
  "양",
] as const;

export const TWELVE_STAGE_START: Record<HeavenlyStem, EarthlyBranch> = {
  갑: "해",
  을: "오",
  병: "인",
  정: "유",
  무: "인",
  기: "유",
  경: "사",
  신: "자",
  임: "신",
  계: "묘",
};

export const HEAVENLY_COMBINATIONS: [HeavenlyStem, HeavenlyStem][] = [
  ["갑", "기"],
  ["을", "경"],
  ["병", "신"],
  ["정", "임"],
  ["무", "계"],
];

export const EARTHLY_SIX_COMBINATIONS: [EarthlyBranch, EarthlyBranch][] = [
  ["자", "축"],
  ["인", "해"],
  ["묘", "술"],
  ["진", "유"],
  ["사", "신"],
  ["오", "미"],
];

export const EARTHLY_CLASHES: [EarthlyBranch, EarthlyBranch][] = [
  ["자", "오"],
  ["축", "미"],
  ["인", "신"],
  ["묘", "유"],
  ["진", "술"],
  ["사", "해"],
];

export const EARTHLY_HARMS: [EarthlyBranch, EarthlyBranch][] = [
  ["자", "미"],
  ["축", "오"],
  ["인", "사"],
  ["묘", "진"],
  ["신", "해"],
  ["유", "술"],
];

export const EARTHLY_DESTRUCTIONS: [EarthlyBranch, EarthlyBranch][] = [
  ["자", "유"],
  ["축", "진"],
  ["인", "해"],
  ["묘", "오"],
  ["사", "신"],
  ["미", "술"],
];

export const EARTHLY_TRIPLE_COMBINATIONS: EarthlyBranch[][] = [
  ["신", "자", "진"],
  ["해", "묘", "미"],
  ["인", "오", "술"],
  ["사", "유", "축"],
];

export const EARTHLY_PUNISHMENTS: EarthlyBranch[][] = [
  ["인", "사", "신"],
  ["축", "술", "미"],
  ["자", "묘"],
  ["진", "진"],
  ["오", "오"],
  ["유", "유"],
  ["해", "해"],
];

export const REFERENCE_JDN = 2447893;
export const REFERENCE_STEM_INDEX = 0;
export const REFERENCE_BRANCH_INDEX = 0;
export const BASE_YEAR_INDEX = 1984;

export function mod(n: number, m: number): number {
  return ((n % m) + m) % m;
}

export function stemIndex(stem: HeavenlyStem): number {
  return HEAVENLY_STEMS.indexOf(stem);
}

export function branchIndex(branch: EarthlyBranch): number {
  return EARTHLY_BRANCHES.indexOf(branch);
}

export function indexToStem(index: number): HeavenlyStem {
  return HEAVENLY_STEMS[mod(index, 10)];
}

export function indexToBranch(index: number): EarthlyBranch {
  return EARTHLY_BRANCHES[mod(index, 12)];
}

export function sexagenaryIndex(stem: HeavenlyStem, branch: EarthlyBranch): number {
  const si = stemIndex(stem);
  const bi = branchIndex(branch);
  for (let i = 0; i < 60; i++) {
    if (mod(i, 10) === si && mod(i, 12) === bi) return i;
  }
  throw new Error("Invalid stem-branch pair");
}

export function sexagenaryFromIndex(index: number): {
  stem: HeavenlyStem;
  branch: EarthlyBranch;
} {
  return {
    stem: indexToStem(index),
    branch: indexToBranch(index),
  };
}

export function getTenGod(
  dayStem: HeavenlyStem,
  targetStem: HeavenlyStem
): string {
  const day = STEM_INFO[dayStem];
  const target = STEM_INFO[targetStem];
  const samePolarity = day.yinYang === target.yinYang;

  if (day.element === target.element) {
    return samePolarity ? "비견" : "겁재";
  }
  if (ELEMENT_GENERATES[day.element] === target.element) {
    return samePolarity ? "식신" : "상관";
  }
  if (ELEMENT_CONTROLS[day.element] === target.element) {
    return samePolarity ? "편재" : "정재";
  }
  if (ELEMENT_CONTROLS[target.element] === day.element) {
    return samePolarity ? "편관" : "정관";
  }
  if (ELEMENT_GENERATES[target.element] === day.element) {
    return samePolarity ? "편인" : "정인";
  }
  return "비견";
}
