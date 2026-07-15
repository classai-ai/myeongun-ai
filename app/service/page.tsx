"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { StepIndicator } from "@/components/layout/Header";
import { Button, Card, PageContainer } from "@/components/ui/Button";
import { SelectionSummary } from "@/components/ui/Selection";
import { SERVICE_CONFIG } from "@/lib/constants/content";
import { loadSession, saveSession } from "@/lib/session";
import type { ServiceType } from "@/lib/types/manseryeok";

const SERVICES = (
  Object.entries(SERVICE_CONFIG) as [
    ServiceType,
    (typeof SERVICE_CONFIG)[ServiceType],
  ][]
).map(([type, config]) => ({ type, ...config }));

export default function ServicePage() {
  const router = useRouter();
  const [selected, setSelected] = useState<ServiceType | null>(null);

  useEffect(() => {
    const session = loadSession();
    if (!session?.birthInput) router.replace("/input");
    else if (session.serviceType) setSelected(session.serviceType);
  }, [router]);

  function handleNext() {
    if (!selected) return;
    saveSession({ serviceType: selected });
    router.push("/counselor");
  }

  return (
    <PageContainer
      title="상담 서비스 선택"
      subtitle="가장 궁금한 주제를 선택해주세요."
    >
      <StepIndicator current={1} />

      <div className="space-y-4">
        {SERVICES.map((s) => (
          <Card
            key={s.type}
            selected={selected === s.type}
            onClick={() => setSelected(s.type)}
            className={`border-t-4 ${s.accent}`}
          >
            <div className="flex items-start gap-3 pr-8">
              <span className="text-2xl">{s.emoji}</span>
              <div>
                <h3 className="font-serif text-lg text-[var(--color-ink)]">
                  {s.title}
                </h3>
                <p className="mt-1 text-sm text-[var(--color-ink)]/70">
                  {s.desc}
                </p>
                <div className="mt-3 flex flex-wrap gap-2">
                  {s.items.map((item) => (
                    <span
                      key={item}
                      className="rounded-full bg-[var(--color-ink)]/5 px-2 py-0.5 text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </Card>
        ))}
      </div>

      {selected && (
        <div className="mt-6">
          <SelectionSummary
            label="선택한 상담"
            value={`${SERVICES.find((s) => s.type === selected)?.emoji} ${SERVICES.find((s) => s.type === selected)?.title}`}
          />
        </div>
      )}

      <div className="mt-8 flex gap-4">
        <Button variant="secondary" onClick={() => router.push("/input")}>
          이전
        </Button>
        <Button className="flex-1" disabled={!selected} onClick={handleNext}>
          다음: 상담가 선택
        </Button>
      </div>
    </PageContainer>
  );
}
