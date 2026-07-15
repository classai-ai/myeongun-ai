import { NextResponse } from "next/server";
import { generateChatReply } from "@/lib/ai/client";
import { chatRequestSchema } from "@/lib/ai/schemas";
import { checkRateLimit, getClientIp } from "@/lib/rate-limit";

export async function POST(request: Request) {
  try {
    const ip = getClientIp(request);
    if (!checkRateLimit(`chat-${ip}`)) {
      return NextResponse.json(
        { error: "요청이 너무 많습니다. 잠시 후 다시 시도해주세요." },
        { status: 429 }
      );
    }

    if (!process.env.OPENAI_API_KEY) {
      return NextResponse.json({
        reply:
          "OpenAI API 키가 설정되지 않아 데모 모드입니다. 추가 질문 기능은 API 키 설정 후 이용할 수 있습니다.",
      });
    }

    const body = await request.json();
    const { manseryeok, serviceType, counselorType, message, chatHistory } =
      chatRequestSchema.parse(body);

    const reply = await generateChatReply(
      manseryeok,
      serviceType,
      counselorType,
      message,
      chatHistory ?? []
    );

    return NextResponse.json({ reply });
  } catch (error) {
    const message =
      error instanceof Error
        ? error.message
        : "답변을 생성하지 못했습니다.";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
