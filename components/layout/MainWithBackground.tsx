"use client";

import { usePathname } from "next/navigation";
import { FlowBackground } from "@/components/layout/FlowBackground";

const FLOW_PATHS = ["/input", "/service", "/counselor", "/analyze", "/result"];

export function MainWithBackground({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isFlowPage = FLOW_PATHS.some((path) => pathname.startsWith(path));

  if (isFlowPage) {
    return <FlowBackground>{children}</FlowBackground>;
  }

  return <>{children}</>;
}
