import OpenAI from "openai";
import type { AnalysisResult } from "@/lib/types/manseryeok";
import { buildAnalysisPrompt, buildChatPrompt } from "./prompts";
import { ANALYSIS_JSON_EXAMPLE, validateAnalysisResult } from "./schemas";
import type { CounselorType, ManseryeokData, ServiceType } from "@/lib/types/manseryeok";

function getClient() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY가 설정되지 않았습니다.");
  }
  return new OpenAI({ apiKey });
}

function stripBirthInfo(manseryeok: ManseryeokData): ManseryeokData {
  return {
    ...manseryeok,
    userInput: {
      ...manseryeok.userInput,
      birthDate: "[redacted]",
      birthTime: manseryeok.userInput.birthTime ? "[redacted]" : null,
      name: manseryeok.userInput.name ? "[redacted]" : undefined,
    },
  };
}

function buildUserContext(manseryeok: ManseryeokData): string | undefined {
  const parts = [
    manseryeok.userInput.concern,
    manseryeok.userInput.occupation,
    manseryeok.userInput.focusQuestion,
  ].filter(Boolean);
  return parts.length ? parts.join(" / ") : undefined;
}

export async function generateAnalysis(
  manseryeok: ManseryeokData,
  serviceType: ServiceType,
  counselorType: CounselorType
): Promise<AnalysisResult> {
  const client = getClient();
  const sanitized = stripBirthInfo(manseryeok);
  const prompt = buildAnalysisPrompt(
    serviceType,
    counselorType,
    JSON.stringify(sanitized, null, 2),
    buildUserContext(manseryeok)
  );

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      { role: "system", content: prompt },
        {
          role: "user",
          content: `위 명식 데이터를 바탕으로 아래 JSON 형식 그대로 분석 결과를 생성해주세요.\n${ANALYSIS_JSON_EXAMPLE}`,
        },
    ],
    response_format: { type: "json_object" },
    temperature: 0.75,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("AI 응답이 비어 있습니다.");

  try {
    return validateAnalysisResult(JSON.parse(content));
  } catch {
    const retry = await client.chat.completions.create({
      model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
      messages: [
        { role: "system", content: prompt },
        {
          role: "user",
          content: `JSON만 반환하세요. 형식:\n${ANALYSIS_JSON_EXAMPLE}`,
        },
      ],
      response_format: { type: "json_object" },
      temperature: 0.3,
    });
    const retryContent = retry.choices[0]?.message?.content;
    if (!retryContent) throw new Error("결과를 정리하지 못했습니다. 다시 시도해주세요.");
    return validateAnalysisResult(JSON.parse(retryContent));
  }
}

export async function generateChatReply(
  manseryeok: ManseryeokData,
  serviceType: ServiceType,
  counselorType: CounselorType,
  message: string,
  chatHistory: { role: "user" | "assistant"; content: string }[] = []
): Promise<string> {
  const client = getClient();
  const sanitized = stripBirthInfo(manseryeok);
  const system = buildChatPrompt(
    serviceType,
    counselorType,
    JSON.stringify(sanitized, null, 2)
  );

  const response = await client.chat.completions.create({
    model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
    messages: [
      { role: "system", content: system },
      ...chatHistory.map((m) => ({ role: m.role, content: m.content })),
      { role: "user", content: message },
    ],
    temperature: 0.85,
    max_tokens: 900,
  });

  const content = response.choices[0]?.message?.content;
  if (!content) throw new Error("답변을 생성하지 못했습니다.");
  return content;
}

export function generateMockAnalysis(
  serviceType: ServiceType
): AnalysisResult {
  const titles: Record<ServiceType, string> = {
    basic: "전반적 성향",
    love: "연애 흐름",
    success: "성공운 흐름",
  };

  return {
    headline: "지금은 방향을 한번 정리해보면 좋은 시기예요.",
    summary:
      "전체적으로 보면, 자기만의 속도를 지키면서 꾸준히 쌓아가는 타입이에요. 한 번에 크게 벌리기보다는 기반을 다지는 쪽이 더 잘 맞아 보여요.",
    evidence: [
      {
        title: "일간과 오행",
        description: "일간의 오행과 월지 관계가 핵심 성향의 기준이 됩니다.",
      },
    ],
    strengths: ["한 번 방향을 잡으면 지속력이 있습니다.", "관계에서 신뢰를 쌓는 편입니다."],
    risks: ["무리한 확장은 피로를 키울 수 있습니다.", "감정적 결정은 신중히 할 필요가 있습니다."],
    sections: [
      {
        title: titles[serviceType],
        score: 4,
        interpretation: "요즘 흐름은 새로운 걸 많이 벌리기보다, 지금 있는 걸 정리하는 쪽이 더 편해 보여요.",
        evidence: "월주와 올해 운의 기운을 보면 정리·선택의 기운이 강해요.",
        advice: "이번 달은 새 일보다, 이미 하고 있는 일부터 정돈해보시면 좋겠어요.",
      },
    ],
    actionItems: [
      "이번 달에는 우선순위 3가지만 정해 실행하세요.",
      "중요한 결정은 하루 이상 시간을 두고 판단하세요.",
    ],
    disclaimer:
      "본 결과는 자기 이해를 위한 참고 자료이며, 미래를 보장하지 않습니다.",
  };
}
