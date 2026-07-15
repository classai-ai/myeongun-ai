"use client";

import { useState } from "react";
import type { AnalysisResult, ManseryeokData } from "@/lib/types/manseryeok";
import { Card } from "@/components/ui/Button";
import { MarkdownText } from "@/components/ui/MarkdownText";
import { PillarChart, FiveElementsChart } from "@/components/saju/Charts";
import { ELEMENT_KO } from "@/lib/saju/constants";

export function ResultView({
  manseryeok,
  analysis,
}: {
  manseryeok: ManseryeokData;
  analysis: AnalysisResult;
}) {
  const [showDetails, setShowDetails] = useState(false);

  return (
    <div className="space-y-6">
      <section className="animate-fade-in rounded-xl border border-[var(--color-gold)]/30 bg-[var(--color-ivory)] p-6">
        <p className="text-sm text-[var(--color-gold)]">오늘의 핵심 한 문장</p>
        <h2 className="mt-2 font-serif text-xl text-[var(--color-ink)] md:text-2xl">
          <MarkdownText content={analysis.headline} inline />
        </h2>
        <div className="mt-3 text-[var(--color-ink)]/80">
          <MarkdownText content={analysis.summary} />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-2">
        <Card>
          <h3 className="font-serif text-lg">사주 명식</h3>
          <div className="mt-4">
            <PillarChart fourPillars={manseryeok.fourPillars} />
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-[var(--color-ink)]/60">일간</span>
              <p className="font-medium">
                {manseryeok.dayMaster.stem} (
                {ELEMENT_KO[manseryeok.dayMaster.element]})
              </p>
            </div>
            <div>
              <span className="text-[var(--color-ink)]/60">신강/신약</span>
              <p className="font-medium">
                {manseryeok.strength.classification}
              </p>
            </div>
            <div>
              <span className="text-[var(--color-ink)]/60">용신(참고)</span>
              <p className="font-medium">
                {ELEMENT_KO[manseryeok.usefulElements.yongsin]}
              </p>
            </div>
            <div>
              <span className="text-[var(--color-ink)]/60">대운</span>
              <p className="font-medium">{manseryeok.luckCycles.direction}</p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => setShowDetails(!showDetails)}
            className="mt-4 text-sm text-[var(--color-gold)] underline"
          >
            {showDetails ? "자세히 접기" : "십성·지장간 자세히 보기"}
          </button>
          {showDetails && (
            <div className="mt-4 space-y-2 border-t pt-4 text-sm">
              {manseryeok.tenGods.slice(0, 8).map((tg, i) => (
                <p key={i}>
                  {tg.target} → {tg.tenGod}
                </p>
              ))}
            </div>
          )}
        </Card>

        <Card>
          <h3 className="font-serif text-lg">오행 분포</h3>
          <div className="mt-4">
            <FiveElementsChart fiveElements={manseryeok.fiveElements} />
          </div>
        </Card>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card className="border-emerald-900/20">
          <h3 className="font-serif text-lg text-emerald-900">강점</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {analysis.strengths.map((s, i) => (
              <li key={i}>
                · <MarkdownText content={s} className="inline" />
              </li>
            ))}
          </ul>
        </Card>
        <Card className="border-red-900/20">
          <h3 className="font-serif text-lg text-red-900">주의할 점</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {analysis.risks.map((r, i) => (
              <li key={i}>
                · <MarkdownText content={r} className="inline" />
              </li>
            ))}
          </ul>
        </Card>
      </div>

      {analysis.sections.map((section, i) => (
        <Card key={i} className="animate-fade-in">
          <div className="flex items-center justify-between">
            <h3 className="font-serif text-lg">{section.title}</h3>
            {section.score && (
              <span className="text-sm text-[var(--color-gold)]">
                {"★".repeat(section.score)}
                {"☆".repeat(5 - section.score)}
              </span>
            )}
          </div>
          <div className="mt-3 text-sm">
            <MarkdownText content={section.interpretation} />
          </div>
          <div className="mt-2 text-xs text-[var(--color-ink)]/60">
            근거: <MarkdownText content={section.evidence} className="inline" />
          </div>
          <div className="mt-2 text-sm font-medium text-[var(--color-gold)]">
            조언: <MarkdownText content={section.advice} className="inline" />
          </div>
        </Card>
      ))}

      <Card>
        <h3 className="font-serif text-lg">추천 행동</h3>
        <ul className="mt-3 space-y-2">
          {analysis.actionItems.map((item, i) => (
            <li key={i} className="flex gap-2 text-sm">
              <span className="text-[var(--color-gold)]">{i + 1}.</span>
              <MarkdownText content={item} />
            </li>
          ))}
        </ul>
      </Card>

      <p className="text-center text-xs text-[var(--color-ivory)]/50">
        {analysis.disclaimer}
      </p>
    </div>
  );
}
