import { ReactNode } from "react";

export function SelectionBadge({ selected }: { selected: boolean }) {
  if (!selected) return null;
  return (
    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--color-gold)] px-3 py-1 text-xs font-semibold text-[var(--color-ink)]">
      ✓ 선택됨
    </span>
  );
}

export function SelectionSummary({
  label,
  value,
}: {
  label: string;
  value: string;
}) {
  return (
    <div className="rounded-xl border border-[var(--color-gold)]/40 bg-[var(--color-gold)]/10 px-4 py-3 text-center">
      <p className="text-xs text-[var(--color-ivory)]/60">{label}</p>
      <p className="mt-1 font-medium text-[var(--color-gold)]">{value}</p>
    </div>
  );
}
