import type {
  AnalysisResult,
  AnalysisSection,
  CounselorType,
  ManseryeokData,
  ServiceType,
} from "@/lib/types/manseryeok";
import { z } from "zod";

export const birthInputSchema = z.object({
  birthDate: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
  birthTime: z.string().nullable(),
  calendarType: z.enum(["solar", "lunar"]),
  isLeapMonth: z.boolean(),
  gender: z.enum(["male", "female"]),
  birthLocation: z.string().min(1),
  birthTimeMode: z.enum(["exact", "approximate", "unknown"]),
  approximateBranch: z.string().optional(),
  name: z.string().optional(),
  concern: z.string().optional(),
  occupation: z.string().optional(),
  focusQuestion: z.string().optional(),
});

export const analyzeRequestSchema = z.object({
  birthInput: birthInputSchema,
  serviceType: z.enum(["basic", "love", "success"]),
  counselorType: z.enum(["cold", "warm"]),
});

export const chatRequestSchema = z.object({
  manseryeok: z.custom<ManseryeokData>(),
  serviceType: z.enum(["basic", "love", "success"]),
  counselorType: z.enum(["cold", "warm"]),
  message: z.string().min(1).max(500),
  chatHistory: z
    .array(
      z.object({
        role: z.enum(["user", "assistant"]),
        content: z.string(),
      })
    )
    .optional(),
});

export const analysisResultSchema = z.object({
  headline: z.string(),
  summary: z.string(),
  evidence: z.array(
    z.object({
      title: z.string(),
      description: z.string(),
    })
  ),
  strengths: z.array(z.string()),
  risks: z.array(z.string()),
  sections: z.array(
    z.object({
      title: z.string(),
      score: z.number().min(1).max(5).optional(),
      interpretation: z.string(),
      evidence: z.string(),
      advice: z.string(),
    })
  ),
  actionItems: z.array(z.string()),
  disclaimer: z.string(),
});

export type AnalyzeRequest = z.infer<typeof analyzeRequestSchema>;
export type ChatRequest = z.infer<typeof chatRequestSchema>;

function asString(value: unknown, fallback = ""): string {
  if (typeof value === "string") return value;
  if (typeof value === "number" || typeof value === "boolean") {
    return String(value);
  }
  return fallback;
}

function normalizeEvidenceItem(
  item: unknown,
  index: number
): { title: string; description: string } {
  if (typeof item === "string") {
    return { title: `근거 ${index + 1}`, description: item };
  }
  if (item && typeof item === "object") {
    const obj = item as Record<string, unknown>;
    return {
      title: asString(obj.title, `근거 ${index + 1}`),
      description: asString(
        obj.description ?? obj.content ?? obj.text ?? obj.summary
      ),
    };
  }
  return { title: `근거 ${index + 1}`, description: "" };
}

function normalizeSection(item: unknown, index: number): AnalysisSection {
  const obj =
    item && typeof item === "object"
      ? (item as Record<string, unknown>)
      : ({} as Record<string, unknown>);

  return {
    title: asString(obj.title, `분석 ${index + 1}`),
    score:
      typeof obj.score === "number"
        ? Math.min(5, Math.max(1, obj.score))
        : undefined,
    interpretation: asString(
      obj.interpretation ?? obj.content ?? obj.summary ?? obj.description
    ),
    evidence: asString(obj.evidence ?? obj.reason ?? obj.basis ?? obj.proof),
    advice: asString(
      obj.advice ?? obj.recommendation ?? obj.action ?? obj.suggestion
    ),
  };
}

function normalizeStringArray(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  return value.map((item) => {
    if (typeof item === "string") return item;
    if (item && typeof item === "object") {
      const obj = item as Record<string, unknown>;
      return asString(obj.text ?? obj.content ?? obj.description ?? obj.title);
    }
    return "";
  }).filter(Boolean);
}

export function normalizeAnalysisResult(data: unknown): unknown {
  if (!data || typeof data !== "object") return data;
  const raw = data as Record<string, unknown>;

  const evidence = Array.isArray(raw.evidence)
    ? raw.evidence.map(normalizeEvidenceItem)
    : [];

  const sections = Array.isArray(raw.sections)
    ? raw.sections.map(normalizeSection)
    : [];

  return {
    headline: asString(raw.headline, "분석 결과"),
    summary: asString(raw.summary, ""),
    evidence,
    strengths: normalizeStringArray(raw.strengths),
    risks: normalizeStringArray(raw.risks),
    sections,
    actionItems: normalizeStringArray(raw.actionItems ?? raw.actions),
    disclaimer: asString(
      raw.disclaimer,
      "본 결과는 자기 이해를 위한 참고 자료입니다."
    ),
  };
}

export function validateAnalysisResult(data: unknown): AnalysisResult {
  const normalized = normalizeAnalysisResult(data);
  const parsed = analysisResultSchema.safeParse(normalized);

  if (!parsed.success) {
    throw new Error("결과를 정리하지 못했습니다. 다시 시도해주세요.");
  }

  return parsed.data;
}

export const ANALYSIS_JSON_EXAMPLE = `{
  "headline": "핵심 한 문장",
  "summary": "전체 요약",
  "evidence": [
    { "title": "일간과 오행", "description": "근거 설명" }
  ],
  "strengths": ["강점1", "강점2"],
  "risks": ["주의점1", "주의점2"],
  "sections": [
    {
      "title": "직업운",
      "score": 4,
      "interpretation": "해석 내용",
      "evidence": "명리학적 근거",
      "advice": "실천 조언"
    }
  ],
  "actionItems": ["행동1", "행동2"],
  "disclaimer": "면책 문구"
}`;
