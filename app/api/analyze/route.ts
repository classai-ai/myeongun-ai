import { NextResponse } from "next/server";
import { generateAnalysis, generateMockAnalysis } from "@/lib/ai/client";
import { analyzeRequestSchema } from "@/lib/ai/schemas";
import { calculateManseryeok } from "@/lib/saju";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(`analyze-${ip}`)) {
      return NextResponse.json(
        { error: "분석이 지연되고 있습니다. 잠시 후 다시 시도해주세요." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const { birthInput, serviceType, counselorType } =
      analyzeRequestSchema.parse(body);

    const manseryeok = calculateManseryeok(birthInput);

    let analysis;
    if (process.env.OPENAI_API_KEY) {
      analysis = await generateAnalysis(
        manseryeok,
        serviceType,
        counselorType
      );
    } else {
      analysis = generateMockAnalysis(serviceType);
    }

    return NextResponse.json({ manseryeok, analysis });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message.includes("OPENAI") ||
          error.message.includes("정리하지 못했습니다")
          ? "분석 결과를 불러오지 못했습니다. 잠시 후 다시 시도해주세요."
          : error.message.startsWith("[")
            ? "결과를 정리하지 못했습니다. 다시 시도해주세요."
            : error.message
        : "분석 결과를 불러오지 못했습니다. 입력한 생년월일을 확인한 후 다시 시도해주세요.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
