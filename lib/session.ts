const STORAGE_KEY = "myeongun-session";

import type { SessionData } from "@/lib/types/manseryeok";

export function saveSession(data: Partial<SessionData>) {
  if (typeof window === "undefined") return;
  const existing = loadSession() ?? {};
  sessionStorage.setItem(
    STORAGE_KEY,
    JSON.stringify({ ...existing, ...data })
  );
}

export function loadSession(): SessionData | null {
  if (typeof window === "undefined") return null;
  const raw = sessionStorage.getItem(STORAGE_KEY);
  if (!raw) return null;
  try {
    return JSON.parse(raw) as SessionData;
  } catch {
    return null;
  }
}

export function clearSession() {
  if (typeof window === "undefined") return;
  sessionStorage.removeItem(STORAGE_KEY);
}

export function hasRequiredSession(): boolean {
  const session = loadSession();
  return Boolean(session?.birthInput && session?.serviceType && session?.counselorType);
}
