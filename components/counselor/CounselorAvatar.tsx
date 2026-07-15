import Image from "next/image";
import type { CounselorType } from "@/lib/types/manseryeok";
import { COUNSELOR_CONFIG } from "@/lib/constants/content";

export function CounselorAvatar({
  type,
  size = "md",
}: {
  type: CounselorType;
  size?: "sm" | "md" | "lg";
}) {
  const config = COUNSELOR_CONFIG[type];
  const sizeClass = {
    sm: "h-12 w-12",
    md: "h-20 w-20",
    lg: "h-28 w-28",
  }[size];

  return (
    <div
      className={`relative ${sizeClass} shrink-0 overflow-hidden rounded-full border-2 border-[var(--color-gold)]/40`}
    >
      <Image
        src={config.image}
        alt={config.name}
        fill
        className="object-cover"
        sizes="112px"
      />
    </div>
  );
}
