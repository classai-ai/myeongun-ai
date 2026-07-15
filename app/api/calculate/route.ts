import { NextResponse } from "next/server";
import { calculateManseryeok } from "@/lib/saju";
import { birthInputSchema } from "@/lib/ai/schemas";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(`calc-${ip}`)) {
      return NextResponse.json(
        { error: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요." },
        { status: 429 }
      );
    }

    const body = await request.json();
    const birthInput = birthInputSchema.parse(body);
    const manseryeok = calculateManseryeok(birthInput);
    return NextResponse.json({ manseryeok });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "사주 계산 중 문제가 발생했습니다.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
