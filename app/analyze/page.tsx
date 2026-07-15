"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { PageContainer } from "@/components/ui/Button";
import { loadSession, saveSession } from "@/lib/session";

const STEPS = [
  "출생 정보를 확인하고 있습니다.",
  "사주 명식을 계산하고 있습니다.",
  "오행의 균형을 살펴보고 있습니다.",
  "현재 운의 흐름을 분석하고 있습니다.",
  "선택한 상담 방식에 맞춰 결과를 정리하고 있습니다.",
];

export default function AnalyzePage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    const session = loadSession();
    if (
      !session?.birthInput ||
      !session?.serviceType ||
      !session?.counselorType
    ) {
      router.replace("/input");
      return;
    }

    let stepIndex = 0;
    const interval = setInterval(() => {
      stepIndex = Math.min(stepIndex + 1, STEPS.length - 1);
      setStep(stepIndex);
    }, 1200);

    async function analyze() {
      try {
        const res = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            birthInput: session!.birthInput,
            serviceType: session!.serviceType,
            counselorType: session!.counselorType,
          }),
        });
        const data = await res.json();
        if (!res.ok) throw new Error(data.error);

        saveSession({
          manseryeok: data.manseryeok,
          analysis: data.analysis,
          chatHistory: [],
        });
        clearInterval(interval);
        router.push("/result");
      } catch (e) {
        clearInterval(interval);
        setError(
          e instanceof Error
            ? e.message
            : "분석 결과를 불러오지 못했습니다. 다시 시도해주세요."
        );
      }
    }

    analyze();
    return () => clearInterval(interval);
  }, [router]);

  return (
    <PageContainer title="분석 중" centered>
      <div className="flex flex-col items-center py-16">
        <div className="relative h-32 w-32">
          <div className="absolute inset-0 animate-spin-slow rounded-full border border-[var(--color-gold)]/30" />
          <div className="absolute inset-4 animate-spin-slow rounded-full border border-dashed border-[var(--color-gold)]/50 [animation-direction:reverse]" />
          <div className="absolute inset-0 flex items-center justify-center font-serif text-[var(--color-gold)]">
            五行
          </div>
        </div>

        <p className="mt-8 max-w-md text-center text-[var(--color-ivory)]/80">
          {STEPS[step]}
        </p>

        <div className="mt-6 flex gap-2">
          {STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 w-8 rounded-full ${
                i <= step ? "bg-[var(--color-gold)]" : "bg-[var(--color-gold)]/20"
              }`}
            />
          ))}
        </div>

        {error && (
          <div className="mt-8 max-w-md text-center">
            <p className="text-red-400">{error}</p>
            <button
              type="button"
              onClick={() => router.push("/input")}
              className="mt-4 text-sm text-[var(--color-gold)] underline"
            >
              입력 정보 확인 후 다시 시도
            </button>
          </div>
        )}
      </div>
    </PageContainer>
  );
}
