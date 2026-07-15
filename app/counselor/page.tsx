"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { CounselorAvatar } from "@/components/counselor/CounselorAvatar";
import { StepIndicator } from "@/components/layout/Header";
import { Button, Card, PageContainer } from "@/components/ui/Button";
import { SelectionSummary } from "@/components/ui/Selection";
import { COUNSELOR_CONFIG } from "@/lib/constants/content";
import { loadSession, saveSession } from "@/lib/session";
import type { CounselorType } from "@/lib/types/manseryeok";

const COUNSELORS = (
  Object.entries(COUNSELOR_CONFIG) as [
    CounselorType,
    (typeof COUNSELOR_CONFIG)[CounselorType],
  ][]
).map(([type, config]) => ({ type, ...config }));

export default function CounselorPage() {
  const router = useRouter();
  const [selected, setSelected] = useState<CounselorType | null>(null);

  useEffect(() => {
    const session = loadSession();
    if (!session?.birthInput || !session?.serviceType) {
      router.replace("/input");
    } else if (session.counselorType) {
      setSelected(session.counselorType);
    }
  }, [router]);

  function handleNext() {
    if (!selected) return;
    saveSession({ counselorType: selected });
    router.push("/analyze");
  }

  return (
    <PageContainer
      title="상담가 선택"
      subtitle="같은 명식도 전달 방식에 따라 다르게 느껴질 수 있습니다."
    >
      <StepIndicator current={2} />

      <div className="grid gap-4 md:grid-cols-2">
        {COUNSELORS.map((c) => (
          <Card
            key={c.type}
            selected={selected === c.type}
            onClick={() => setSelected(c.type)}
          >
            <div className="flex flex-col items-center text-center">
              <div
                className={`rounded-full p-1 transition-all ${
                  selected === c.type
                    ? "ring-4 ring-[var(--color-gold)]/40"
                    : ""
                }`}
              >
                <CounselorAvatar type={c.type} size="lg" />
              </div>
              <p className="mt-3 text-xs font-medium text-[var(--color-gold)]">
                {c.name}
              </p>
              <h3 className="mt-1 font-serif text-lg text-[var(--color-ink)]">
                {c.title}
              </h3>
              <p className="mt-2 text-sm text-[var(--color-ink)]/70">{c.desc}</p>
              <blockquote className="mt-4 border-t border-[var(--color-gold)]/20 pt-4 text-sm italic text-[var(--color-ink)]/80">
                &ldquo;{c.sample}&rdquo;
              </blockquote>
            </div>
          </Card>
        ))}
      </div>

      {selected && (
        <div className="mt-6">
          <SelectionSummary
            label="선택한 상담가"
            value={COUNSELORS.find((c) => c.type === selected)?.name ?? ""}
          />
        </div>
      )}

      <div className="mt-8 flex gap-4">
        <Button variant="secondary" onClick={() => router.push("/service")}>
          이전
        </Button>
        <Button className="flex-1" disabled={!selected} onClick={handleNext}>
          분석 시작
        </Button>
      </div>
    </PageContainer>
  );
}
