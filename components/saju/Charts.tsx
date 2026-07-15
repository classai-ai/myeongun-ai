import type { Element, FourPillars } from "@/lib/types/manseryeok";
import { ELEMENT_KO } from "@/lib/saju/constants";

const ELEMENT_COLORS: Record<Element, string> = {
  wood: "bg-emerald-700/70",
  fire: "bg-red-800/60",
  earth: "bg-amber-700/60",
  metal: "bg-slate-400/70",
  water: "bg-blue-900/70",
};

const PILLAR_LABELS = [
  { key: "hour", label: "시주" },
  { key: "day", label: "일주" },
  { key: "month", label: "월주" },
  { key: "year", label: "년주" },
] as const;

export function PillarChart({ fourPillars }: { fourPillars: FourPillars }) {
  const pillars = PILLAR_LABELS.map(({ key, label }) => {
    const pillar =
      key === "hour"
        ? fourPillars.hour
        : fourPillars[key as "year" | "month" | "day"];
    return { label, pillar };
  });

  return (
    <div className="grid grid-cols-4 gap-2 md:gap-4">
      {pillars.map(({ label, pillar }) => (
        <div
          key={label}
          className="flex flex-col items-center rounded-lg border border-[var(--color-gold)]/20 bg-[var(--color-ink)]/5 p-3"
        >
          <span className="mb-2 text-xs text-[var(--color-ink)]/60">{label}</span>
          {pillar ? (
            <>
              <span className="font-serif text-2xl text-[var(--color-ink)]">
                {pillar.heavenlyStem}
              </span>
              <span className="font-serif text-2xl text-[var(--color-gold)]">
                {pillar.earthlyBranch}
              </span>
              <span className="mt-1 text-[10px] text-[var(--color-ink)]/50">
                {ELEMENT_KO[pillar.stemElement]} ·{" "}
                {pillar.stemYinYang === "yang" ? "양" : "음"}
              </span>
            </>
          ) : (
            <span className="text-sm text-[var(--color-ink)]/40">미입력</span>
          )}
        </div>
      ))}
    </div>
  );
}

export function FiveElementsChart({
  fiveElements,
}: {
  fiveElements: Record<Element, number>;
}) {
  const total = Object.values(fiveElements).reduce((a, b) => a + b, 0) || 1;
  const items = (Object.entries(fiveElements) as [Element, number][]).map(
    ([element, count]) => ({
      element,
      count,
      pct: Math.round((count / total) * 100),
      label: ELEMENT_KO[element],
    })
  );

  return (
    <div className="space-y-3">
      {items.map(({ element, pct, label, count }) => (
        <div key={element}>
          <div className="mb-1 flex justify-between text-sm">
            <span>{label}</span>
            <span className="text-[var(--color-ink)]/60">
              {count.toFixed(1)} ({pct}%)
            </span>
          </div>
          <div className="h-2 overflow-hidden rounded-full bg-[var(--color-ink)]/10">
            <div
              className={`h-full rounded-full ${ELEMENT_COLORS[element]}`}
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      ))}
    </div>
  );
}
