import type { ReactNode } from "react";
import { BackgroundVideo } from "@/components/ui/BackgroundVideo";

export function FlowBackground({ children }: { children: ReactNode }) {
  return (
    <div className="relative min-h-full">
      <div className="fixed inset-0 -z-10">
        <BackgroundVideo
          src="/videos/main-bg.mp4"
          overlayClassName="bg-[#171816]/72"
        />
      </div>
      <div className="relative z-0">{children}</div>
    </div>
  );
}
