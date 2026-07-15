import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";
import {
  COUNSELOR_CONFIG,
  HOME_SERVICES,
} from "@/lib/constants/content";

export default function HomePage() {
  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[70vh] overflow-hidden px-4 py-20 md:py-28">
        <BackgroundVideo
          src="/videos/hero.mp4"
          overlayClassName="bg-[#171816]/55"
        />
        <div className="relative z-10 mx-auto max-w-3xl text-center">
          <p className="text-sm tracking-widest text-[var(--color-gold)]">
            MYEONGUN AI
          </p>
          <h1 className="mt-4 font-serif text-3xl leading-snug text-[var(--color-ivory)] md:text-5xl">
            당신의 사주를 계산하고,
            <br />
            AI가 이해하기 쉽게 해석합니다
          </h1>
          <p className="mt-6 text-[var(--color-ivory)]/80">
            막연한 예언이 아니라 명식의 구조와 흐름을 바탕으로 지금 필요한
            방향을 확인해보세요.
          </p>
          <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <Link href="/input">
              <Button>내 사주 확인하기</Button>
            </Link>
            <a href="#services">
              <Button variant="secondary">상담 방식 살펴보기</Button>
            </a>
          </div>
        </div>
      </section>

      <section className="relative border-y border-[var(--color-gold)]/10 px-4 py-12">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="font-serif text-xl text-[var(--color-gold)]">
            AI가 사주를 계산하지 않습니다
          </h2>
          <p className="mt-4 text-[var(--color-ivory)]/70">
            별도의 사주 계산 엔진으로 산출된 명식 데이터를 기반으로 사주
            분석을 진행합니다. 잘못된 계산, 근거 없는 해석, 매번 달라지는
            결과를 줄입니다.
          </p>
        </div>
      </section>

      {/* 세 가지 상담 + 두 가지 상담 스타일 — bottom-bg */}
      <div className="relative overflow-hidden">
        <BackgroundVideo
          src="/videos/bottom-bg.mp4"
          overlayClassName="bg-[#171816]/65"
          className="!absolute inset-0"
        />

        <section id="services" className="relative z-10 px-4 py-16">
          <div className="mx-auto max-w-5xl text-center">
            <h2 className="font-serif text-2xl text-[var(--color-ivory)]">
              세 가지 상담
            </h2>
            <div className="mt-10 grid gap-6 md:grid-cols-3">
              {HOME_SERVICES.map((s) => (
                <div
                  key={s.type}
                  className="rounded-xl border border-[var(--color-gold)]/20 bg-[#171816]/40 p-6 text-center backdrop-blur-sm"
                  style={{ borderTopColor: s.color, borderTopWidth: 3 }}
                >
                  <span className="text-3xl">{s.emoji}</span>
                  <h3 className="mt-3 font-serif text-lg text-[var(--color-ivory)]">
                    {s.title}
                  </h3>
                  <p className="mt-2 text-sm text-[var(--color-ivory)]/70">
                    {s.homeDesc}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="relative z-10 px-4 pb-16">
          <div className="mx-auto max-w-3xl rounded-xl border border-[var(--color-gold)]/20 bg-[#171816]/40 p-8 text-center backdrop-blur-sm">
            <h2 className="font-serif text-xl text-[var(--color-ivory)]">
              두 가지 상담 스타일
            </h2>
            <div className="mt-8 grid gap-8 md:grid-cols-2">
              {(["cold", "warm"] as const).map((type) => {
                const c = COUNSELOR_CONFIG[type];
                return (
                  <div key={type} className="flex flex-col items-center">
                    <div className="relative h-28 w-28 overflow-hidden rounded-full border-2 border-[var(--color-gold)]/40">
                      <Image
                        src={c.image}
                        alt={c.name}
                        fill
                        className="object-cover"
                        sizes="112px"
                      />
                    </div>
                    <h3 className="mt-4 font-medium text-[var(--color-gold)]">
                      {c.name}
                    </h3>
                    <p className="mt-2 text-sm text-[var(--color-ivory)]/70">
                      {type === "cold"
                        ? "현실을 분명하게 짚고, 지금 해야 할 행동을 직접 제안합니다."
                        : "마음을 먼저 살피고, 부담을 줄이며 실천 가능한 방향을 제안합니다."}
                    </p>
                  </div>
                );
              })}
            </div>
            <div className="mt-8">
              <Link href="/input">
                <Button>시작하기</Button>
              </Link>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}
