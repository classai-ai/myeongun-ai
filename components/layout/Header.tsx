"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const STEPS = [
  { href: "/input", label: "정보 입력" },
  { href: "/service", label: "상담 선택" },
  { href: "/counselor", label: "상담가 선택" },
  { href: "/analyze", label: "분석" },
  { href: "/result", label: "결과" },
];

export function Header() {
  const pathname = usePathname();
  const isHome = pathname === "/";

  return (
    <header className="border-b border-[var(--color-gold)]/20 bg-[var(--color-ink)]/95 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="font-serif text-xl text-[var(--color-ivory)]">
          명운 AI
        </Link>
        {!isHome && (
          <nav className="hidden gap-4 text-sm text-[var(--color-ivory)]/70 md:flex">
            {STEPS.map((step) => (
              <span
                key={step.href}
                className={
                  pathname === step.href
                    ? "text-[var(--color-gold)]"
                    : undefined
                }
              >
                {step.label}
              </span>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="mt-auto border-t border-[var(--color-gold)]/20 bg-[var(--color-ink)] px-4 py-8 text-center text-sm text-[var(--color-ivory)]/60">
      <p>명식은 정확하게 계산하고, 해석은 이해하기 쉽게 전달합니다.</p>
      <p className="mt-2">
        본 서비스는 참고용 상담이며, 중요한 결정은 전문가와 상담하세요.
      </p>
    </footer>
  );
}

export function StepIndicator({ current }: { current: number }) {
  return (
    <div className="mb-8 flex items-center justify-center gap-2">
      {STEPS.slice(0, 4).map((step, i) => (
        <div key={step.href} className="flex items-center gap-2">
          <div
            className={`flex h-8 w-8 items-center justify-center rounded-full text-sm ${
              i <= current
                ? "bg-[var(--color-gold)] text-[var(--color-ink)]"
                : "border border-[var(--color-gold)]/30 text-[var(--color-ivory)]/50"
            }`}
          >
            {i + 1}
          </div>
          {i < 3 && (
            <div
              className={`h-px w-8 ${i < current ? "bg-[var(--color-gold)]" : "bg-[var(--color-gold)]/20"}`}
            />
          )}
        </div>
      ))}
    </div>
  );
}
