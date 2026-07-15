import { describe, expect, it } from "vitest";
import { validateAnalysisResult } from "../schemas";

describe("validateAnalysisResult", () => {
  it("normalizes string evidence to objects", () => {
    const result = validateAnalysisResult({
      headline: "테스트",
      summary: "요약",
      evidence: ["근거1", "근거2"],
      strengths: ["강점"],
      risks: ["주의"],
      sections: [
        {
          title: "직업",
          content: "해석 내용",
          reason: "명리 근거",
          recommendation: "조언",
        },
      ],
      actionItems: ["행동1"],
      disclaimer: "면책",
    });

    expect(result.evidence[0]).toEqual({
      title: "근거 1",
      description: "근거1",
    });
    expect(result.sections[0].interpretation).toBe("해석 내용");
    expect(result.sections[0].evidence).toBe("명리 근거");
    expect(result.sections[0].advice).toBe("조언");
  });
});
