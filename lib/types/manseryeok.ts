export type CalendarType = "solar" | "lunar";
export type Gender = "male" | "female";
export type BirthTimeMode = "exact" | "approximate" | "unknown";
export type ServiceType = "basic" | "love" | "success";
export type CounselorType = "cold" | "warm";
export type Element = "wood" | "fire" | "earth" | "metal" | "water";
export type YinYang = "yang" | "yin";
export type StrengthClass = "신강" | "신약" | "중화";
export type Confidence = "low" | "medium";

export interface BirthInput {
  birthDate: string;
  birthTime: string | null;
  calendarType: CalendarType;
  isLeapMonth: boolean;
  gender: Gender;
  birthLocation: string;
  birthTimeMode: BirthTimeMode;
  approximateBranch?: string;
  name?: string;
  concern?: string;
  occupation?: string;
  focusQuestion?: string;
}

export interface Pillar {
  heavenlyStem: string;
  earthlyBranch: string;
  stemElement: Element;
  stemYinYang: YinYang;
  branchElement: Element;
}

export interface FourPillars {
  year: Pillar;
  month: Pillar;
  day: Pillar;
  hour: Pillar | null;
}

export interface TenGodEntry {
  target: string;
  pillar: "year" | "month" | "day" | "hour" | "hidden";
  tenGod: string;
}

export interface TwelveStageEntry {
  branch: string;
  pillar: "year" | "month" | "day" | "hour";
  stage: string;
}

export interface RelationshipEntry {
  type: string;
  members: string[];
  description: string;
}

export interface DaeunEntry {
  index: number;
  stem: string;
  branch: string;
  startAge: number;
  startDate: string;
}

export interface SeunEntry {
  year: number;
  stem: string;
  branch: string;
}

export interface ManseryeokData {
  userInput: BirthInput;
  fourPillars: FourPillars;
  dayMaster: {
    stem: string;
    element: Element;
    yinYang: YinYang;
  };
  fiveElements: Record<Element, number>;
  hiddenStems: Record<string, string[]>;
  tenGods: TenGodEntry[];
  twelveStages: TwelveStageEntry[];
  relationships: {
    combinations: RelationshipEntry[];
    clashes: RelationshipEntry[];
    punishments: RelationshipEntry[];
    harms: RelationshipEntry[];
    destructions: RelationshipEntry[];
    tripleCombinations: RelationshipEntry[];
  };
  strength: {
    classification: StrengthClass;
    evidence: string[];
  };
  usefulElements: {
    yongsin: Element;
    heesin: Element;
    gisin: Element;
    confidence: Confidence;
  };
  luckCycles: {
    daeun: DaeunEntry[];
    seun: SeunEntry[];
    direction: "순행" | "역행";
  };
}

export interface AnalysisEvidence {
  title: string;
  description: string;
}

export interface AnalysisSection {
  title: string;
  score?: number;
  interpretation: string;
  evidence: string;
  advice: string;
}

export interface AnalysisResult {
  headline: string;
  summary: string;
  evidence: AnalysisEvidence[];
  strengths: string[];
  risks: string[];
  sections: AnalysisSection[];
  actionItems: string[];
  disclaimer: string;
}

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface SessionData {
  birthInput: BirthInput;
  serviceType: ServiceType;
  counselorType: CounselorType;
  manseryeok?: ManseryeokData;
  analysis?: AnalysisResult;
  chatHistory?: ChatMessage[];
}
