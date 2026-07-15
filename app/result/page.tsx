"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ChatPanel } from "@/components/result/ChatPanel";
import { ResultView } from "@/components/result/ResultView";
import { Button, PageContainer } from "@/components/ui/Button";
import { clearSession, loadSession } from "@/lib/session";
import type { SessionData } from "@/lib/types/manseryeok";

const SERVICE_LABELS = {
  basic: "기본 사주",
  love: "연애 상담",
  success: "성공운 상담",
};

const COUNSELOR_LABELS = {
  cold: "냉철한 상담가",
  warm: "공감형 상담가",
};

export default function ResultPage() {
  const router = useRouter();
  const [session, setSession] = useState<SessionData | null>(null);
  const [chatOpen, setChatOpen] = useState(false);

  useEffect(() => {
    const data = loadSession();
    if (!data?.manseryeok || !data?.analysis) {
      router.replace("/input");
      return;
    }
    setSession(data);
  }, [router]);

  if (!session?.manseryeok || !session?.analysis) {
    return null;
  }

  function handleRestart() {
    clearSession();
    router.push("/input");
  }

  return (
    <PageContainer>
      <div className="mb-6">
        {session.birthInput.name && (
          <p className="text-sm text-[var(--color-gold)]">
            {session.birthInput.name}님
          </p>
        )}
        <h1 className="font-serif text-2xl">분석 결과</h1>
        <p className="mt-1 text-sm text-[var(--color-ivory)]/60">
          {SERVICE_LABELS[session.serviceType]} ·{" "}
          {COUNSELOR_LABELS[session.counselorType]}
        </p>
      </div>

      <ResultView
        manseryeok={session.manseryeok}
        analysis={session.analysis}
      />

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button className="flex-1" onClick={() => setChatOpen(true)}>
          추가 질문 이어하기
        </Button>
        <Button variant="secondary" className="flex-1" onClick={handleRestart}>
          다시 시작
        </Button>
      </div>

      <ChatPanel
        open={chatOpen}
        onClose={() => setChatOpen(false)}
        manseryeok={session.manseryeok}
        serviceType={session.serviceType}
        counselorType={session.counselorType}
        initialHistory={session.chatHistory}
      />

      <p className="mt-8 text-center text-xs text-[var(--color-ivory)]/40">
        본 서비스의 사주 해석은 자기 이해와 선택을 돕기 위한 참고 정보입니다.
        미래의 사건이나 결과를 보장하지 않으며, 건강, 법률, 투자, 의료와 관련된
        중요한 결정은 해당 분야의 전문가와 상담하시기 바랍니다.
      </p>
    </PageContainer>
  );
}
