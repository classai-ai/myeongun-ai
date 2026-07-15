"use client";

import { useEffect, useRef, useState } from "react";
import type {
  ChatMessage,
  CounselorType,
  ManseryeokData,
  ServiceType,
} from "@/lib/types/manseryeok";
import { Button } from "@/components/ui/Button";
import { MarkdownText } from "@/components/ui/MarkdownText";
import { CounselorAvatar } from "@/components/counselor/CounselorAvatar";
import { COUNSELOR_CONFIG } from "@/lib/constants/content";
import { saveSession } from "@/lib/session";

const SUGGESTED: Record<ServiceType, string[]> = {
  basic: [
    "저에게 잘 맞는 직업은 무엇인가요?",
    "인간관계에서 어떤 점을 조심해야 하나요?",
    "올해 가장 집중해야 할 부분은 무엇인가요?",
  ],
  love: [
    "지금 새로운 사람을 만나는 것이 좋을까요?",
    "연애에서 왜 같은 문제를 반복하나요?",
    "관계를 오래 유지하려면 무엇을 바꿔야 하나요?",
  ],
  success: [
    "지금 이직을 준비하는 것이 좋을까요?",
    "창업보다 조직 생활이 더 잘 맞나요?",
    "현재 가장 먼저 준비해야 할 것은 무엇인가요?",
  ],
};

export function ChatPanel({
  open,
  onClose,
  manseryeok,
  serviceType,
  counselorType,
  initialHistory = [],
}: {
  open: boolean;
  onClose: () => void;
  manseryeok: ManseryeokData;
  serviceType: ServiceType;
  counselorType: CounselorType;
  initialHistory?: ChatMessage[];
}) {
  const [messages, setMessages] = useState<ChatMessage[]>(initialHistory);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const bottomRef = useRef<HTMLDivElement>(null);
  const counselor = COUNSELOR_CONFIG[counselorType];

  useEffect(() => {
    if (open) {
      setMessages(initialHistory);
    }
  }, [open, initialHistory]);

  useEffect(() => {
    if (open) {
      bottomRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, open, loading]);

  async function sendMessage(text: string) {
    if (!text.trim() || loading) return;
    setError("");
    setLoading(true);
    const userMsg: ChatMessage = { role: "user", content: text };
    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInput("");

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          manseryeok,
          serviceType,
          counselorType,
          message: text,
          chatHistory: messages,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error);
      const updated = [
        ...newHistory,
        { role: "assistant" as const, content: data.reply },
      ];
      setMessages(updated);
      saveSession({ chatHistory: updated });
    } catch (e) {
      setError(e instanceof Error ? e.message : "오류가 발생했습니다.");
      setMessages(messages);
    } finally {
      setLoading(false);
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/60 p-0 sm:items-center sm:p-4">
      <div className="flex h-[88vh] w-full max-w-lg flex-col rounded-t-2xl border border-[var(--color-gold)]/30 bg-[#1c1b19] shadow-2xl sm:h-[80vh] sm:rounded-2xl">
        <div className="flex items-center justify-between border-b border-[var(--color-gold)]/20 px-4 py-4">
          <div className="flex items-center gap-3">
            <CounselorAvatar type={counselorType} size="sm" />
            <div>
              <p className="font-medium text-[var(--color-ivory)]">
                {counselor.name}
              </p>
              <p className="text-xs text-[var(--color-ivory)]/60">
                추가 질문 상담
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg px-3 py-1 text-sm text-[var(--color-ivory)]/70 hover:bg-white/10"
          >
            닫기
          </button>
        </div>

        <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4">
          {messages.length === 0 && (
            <div className="rounded-xl border border-[var(--color-gold)]/20 bg-[#252422] p-4 text-center">
              <p className="text-sm text-[var(--color-ivory)]/80">
                궁금한 점을 자유롭게 질문하거나
                <br />
                아래 추천 질문을 선택해보세요.
              </p>
              <div className="mt-4 flex flex-col gap-2">
                {SUGGESTED[serviceType].map((q) => (
                  <button
                    key={q}
                    type="button"
                    onClick={() => sendMessage(q)}
                    className="rounded-lg border border-[var(--color-gold)]/30 bg-[#2f2d2a] px-3 py-2 text-left text-sm text-[var(--color-ivory)] hover:border-[var(--color-gold)]/60"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </div>
          )}

          {messages.map((m, i) => (
            <div
              key={i}
              className={`flex gap-2 ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              {m.role === "assistant" && (
                <CounselorAvatar type={counselorType} size="sm" />
              )}
              <div
                className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm ${
                  m.role === "user"
                    ? "bg-[var(--color-gold)] text-[var(--color-ink)]"
                    : "bg-[#2f2d2a] text-[var(--color-ivory)]"
                }`}
              >
                {m.role === "assistant" ? (
                  <MarkdownText content={m.content} />
                ) : (
                  <p className="whitespace-pre-wrap">{m.content}</p>
                )}
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex items-center gap-2 text-sm text-[var(--color-ivory)]/60">
              <CounselorAvatar type={counselorType} size="sm" />
              <span>답변을 작성하고 있습니다...</span>
            </div>
          )}
          <div ref={bottomRef} />
        </div>

        {error && (
          <p className="px-4 text-sm text-red-400">{error}</p>
        )}

        <form
          className="border-t border-[var(--color-gold)]/20 p-4"
          onSubmit={(e) => {
            e.preventDefault();
            sendMessage(input);
          }}
        >
          <div className="flex gap-2">
            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="궁금한 점을 입력하세요"
              className="flex-1 rounded-xl border border-[var(--color-gold)]/30 bg-[#252422] px-4 py-3 text-sm text-[var(--color-ivory)] placeholder:text-[var(--color-ivory)]/40 outline-none focus:border-[var(--color-gold)]"
              maxLength={500}
            />
            <Button type="submit" loading={loading}>
              전송
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
}
