import type { CounselorType, ServiceType } from "@/lib/types/manseryeok";

export const SERVICE_CONFIG: Record<
  ServiceType,
  {
    emoji: string;
    title: string;
    desc: string;
    items: string[];
    accent: string;
    color: string;
  }
> = {
  basic: {
    emoji: "🔮",
    title: "기본 사주",
    desc: "나의 성향과 인생 전반의 흐름을 확인합니다.",
    items: ["성격", "재물", "직업", "관계", "현재 운"],
    accent: "border-t-[var(--color-green)]",
    color: "var(--color-green)",
  },
  love: {
    emoji: "💕",
    title: "연애 상담",
    desc: "연애할 때 반복되는 감정과 관계의 흐름을 살펴봅니다.",
    items: ["연애 성향", "관계 패턴", "새로운 인연", "감정 표현"],
    accent: "border-t-[var(--color-burgundy)]",
    color: "var(--color-burgundy)",
  },
  success: {
    emoji: "🚀",
    title: "성공운 상담",
    desc: "일, 이직, 사업과 성취의 방향을 분석합니다.",
    items: ["직업 적성", "이직", "창업", "재물", "성과"],
    accent: "border-t-[var(--color-blue)]",
    color: "var(--color-blue)",
  },
};

export const COUNSELOR_CONFIG: Record<
  CounselorType,
  {
    name: string;
    title: string;
    desc: string;
    sample: string;
    image: string;
  }
> = {
  cold: {
    name: "냉철한 상담가",
    title: "현실을 분명하게 짚는 상담",
    desc: "장점보다 위험 요소를 먼저 확인하고, 지금 해야 할 행동을 직접 제안합니다.",
    sample:
      "지금은 시작보다 정리가 필요합니다. 무리한 확장은 피하는 편이 좋습니다.",
    image: "/images/counselor-cold.png",
  },
  warm: {
    name: "공감형 상담가",
    title: "감정을 이해하고 방향을 찾는 상담",
    desc: "현재의 마음을 먼저 살피고, 부담을 줄이면서 실천할 수 있는 방향을 제안합니다.",
    sample:
      "지금의 답답함은 자연스러운 과정일 수 있습니다. 작은 변화부터 시작해도 괜찮습니다.",
    image: "/images/counselor-warm.png",
  },
};

export const HOME_SERVICES = (
  Object.entries(SERVICE_CONFIG) as [ServiceType, (typeof SERVICE_CONFIG)[ServiceType]][]
).map(([type, config]) => ({
  type,
  ...config,
  homeDesc:
    type === "basic"
      ? "성향, 재물, 직업, 관계, 현재 운의 흐름"
      : type === "love"
        ? "연애 성향, 관계 패턴, 새로운 인연"
        : "직업, 이직, 창업, 재물, 성과",
}));
