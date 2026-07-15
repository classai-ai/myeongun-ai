"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { StepIndicator } from "@/components/layout/Header";
import { Button, PageContainer } from "@/components/ui/Button";
import type { BirthInput, BirthTimeMode } from "@/lib/types/manseryeok";
import { loadSession, saveSession } from "@/lib/session";

const CITIES = ["Seoul", "Busan", "Daegu", "Incheon", "Gwangju", "Daejeon"];
const BRANCHES = ["자", "축", "인", "묘", "진", "사", "오", "미", "신", "유", "술", "해"];

export default function InputPage() {
  const router = useRouter();
  const existing = loadSession()?.birthInput;

  const [form, setForm] = useState<BirthInput>({
    birthDate: existing?.birthDate ?? "1990-01-01",
    birthTime: existing?.birthTime ?? "09:00",
    calendarType: existing?.calendarType ?? "solar",
    isLeapMonth: existing?.isLeapMonth ?? false,
    gender: existing?.gender ?? "female",
    birthLocation: existing?.birthLocation ?? "Seoul",
    birthTimeMode: existing?.birthTimeMode ?? "exact",
    approximateBranch: existing?.approximateBranch ?? "진",
    name: existing?.name ?? "",
    concern: existing?.concern ?? "",
    occupation: existing?.occupation ?? "",
    focusQuestion: existing?.focusQuestion ?? "",
  });

  const [error, setError] = useState("");

  function update<K extends keyof BirthInput>(key: K, value: BirthInput[K]) {
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!/^\d{4}-\d{2}-\d{2}$/.test(form.birthDate)) {
      setError("올바른 생년월일을 입력해주세요.");
      return;
    }

    const payload: BirthInput = {
      ...form,
      birthTime:
        form.birthTimeMode === "unknown" ? null : form.birthTime,
    };

    saveSession({ birthInput: payload });
    router.push("/service");
  }

  return (
    <PageContainer
      title="출생 정보 입력"
      subtitle="사주 계산에 필요한 정보를 입력해주세요."
    >
      <StepIndicator current={0} />

      <form
        onSubmit={handleSubmit}
        className="space-y-6 rounded-xl border border-[var(--color-gold)]/20 bg-[var(--color-ivory)]/5 p-6"
      >
        <div>
          <label className="mb-2 block text-sm">이름 (선택)</label>
          <input
            value={form.name}
            onChange={(e) => update("name", e.target.value)}
            className="w-full rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-ink)]/30 px-4 py-2 text-[var(--color-ivory)]"
            placeholder="닉네임"
          />
        </div>

        <div>
          <label className="mb-2 block text-sm">생년월일</label>
          <input
            type="date"
            value={form.birthDate}
            onChange={(e) => update("birthDate", e.target.value)}
            className="w-full rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-ink)]/30 px-4 py-2 text-[var(--color-ivory)]"
            required
          />
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm">달력</label>
            <select
              value={form.calendarType}
              onChange={(e) =>
                update("calendarType", e.target.value as BirthInput["calendarType"])
              }
              className="w-full rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-ink)]/30 px-4 py-2 text-[var(--color-ivory)]"
            >
              <option value="solar">양력</option>
              <option value="lunar">음력</option>
            </select>
          </div>
          {form.calendarType === "lunar" && (
            <div className="flex items-end">
              <label className="flex items-center gap-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.isLeapMonth}
                  onChange={(e) => update("isLeapMonth", e.target.checked)}
                />
                윤달
              </label>
            </div>
          )}
        </div>

        <div>
          <label className="mb-2 block text-sm">출생 시간</label>
          <select
            value={form.birthTimeMode}
            onChange={(e) =>
              update("birthTimeMode", e.target.value as BirthTimeMode)
            }
            className="mb-3 w-full rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-ink)]/30 px-4 py-2 text-[var(--color-ivory)]"
          >
            <option value="exact">정확히 알고 있음</option>
            <option value="approximate">대략적인 시간대</option>
            <option value="unknown">모름</option>
          </select>

          {form.birthTimeMode === "exact" && (
            <input
              type="time"
              value={form.birthTime ?? "09:00"}
              onChange={(e) => update("birthTime", e.target.value)}
              className="w-full rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-ink)]/30 px-4 py-2 text-[var(--color-ivory)]"
            />
          )}

          {form.birthTimeMode === "approximate" && (
            <select
              value={form.approximateBranch}
              onChange={(e) => update("approximateBranch", e.target.value)}
              className="w-full rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-ink)]/30 px-4 py-2 text-[var(--color-ivory)]"
            >
              {BRANCHES.map((b) => (
                <option key={b} value={b}>
                  {b}시
                </option>
              ))}
            </select>
          )}

          {form.birthTimeMode === "unknown" && (
            <p className="text-xs text-[var(--color-gold)]">
              시주가 없으면 시간 관련 해석 정확도가 낮아질 수 있습니다.
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="mb-2 block text-sm">성별</label>
            <select
              value={form.gender}
              onChange={(e) =>
                update("gender", e.target.value as BirthInput["gender"])
              }
              className="w-full rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-ink)]/30 px-4 py-2 text-[var(--color-ivory)]"
            >
              <option value="female">여성</option>
              <option value="male">남성</option>
            </select>
          </div>
          <div>
            <label className="mb-2 block text-sm">출생 지역</label>
            <select
              value={form.birthLocation}
              onChange={(e) => update("birthLocation", e.target.value)}
              className="w-full rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-ink)]/30 px-4 py-2 text-[var(--color-ivory)]"
            >
              {CITIES.map((c) => (
                <option key={c} value={c}>
                  {c}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label className="mb-2 block text-sm">현재 고민 (선택)</label>
          <textarea
            value={form.concern}
            onChange={(e) => update("concern", e.target.value)}
            rows={2}
            className="w-full rounded-lg border border-[var(--color-gold)]/30 bg-[var(--color-ink)]/30 px-4 py-2 text-[var(--color-ivory)]"
          />
        </div>

        <p className="text-xs text-[var(--color-ivory)]/50">
          입력 정보는 분석에만 사용되며 서버에 장기 저장하지 않습니다. 새로고침
          시 데이터가 사라질 수 있습니다.
        </p>

        {error && <p className="text-sm text-red-400">{error}</p>}

        <Button type="submit" className="w-full">
          다음: 상담 선택
        </Button>
      </form>
    </PageContainer>
  );
}
