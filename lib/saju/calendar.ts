import KoreanLunarCalendar from "korean-lunar-calendar";
import type { BirthInput } from "@/lib/types/manseryeok";
import { EARTHLY_BRANCHES } from "./constants";

const BRANCH_HOURS: Record<string, number> = {
  자: 0,
  축: 2,
  인: 4,
  묘: 6,
  진: 8,
  사: 10,
  오: 12,
  미: 14,
  신: 16,
  유: 18,
  술: 20,
  해: 22,
};

export function parseDateParts(dateStr: string): {
  year: number;
  month: number;
  day: number;
} {
  const [year, month, day] = dateStr.split("-").map(Number);
  if (!year || !month || !day) {
    throw new Error("올바른 생년월일을 입력해주세요.");
  }
  return { year, month, day };
}

export function parseBirthDate(input: BirthInput): {
  year: number;
  month: number;
  day: number;
} {
  let { year, month, day } = parseDateParts(input.birthDate);

  if (input.calendarType === "lunar") {
    const calendar = new KoreanLunarCalendar();
    calendar.setLunarDate(year, month, day, input.isLeapMonth);
    const solar = calendar.getSolarCalendar();
    if (!solar) {
      throw new Error("음력 날짜를 확인해주세요.");
    }
    year = solar.year;
    month = solar.month;
    day = solar.day;
  }

  return { year, month, day };
}

export function resolveBirthDateTime(input: BirthInput): Date | null {
  const { year, month, day } = parseBirthDate(input);

  if (input.birthTimeMode === "unknown") {
    return null;
  }

  let hour = 12;
  let minute = 0;

  if (input.birthTimeMode === "approximate" && input.approximateBranch) {
    hour = BRANCH_HOURS[input.approximateBranch] ?? 12;
    minute = 30;
  } else if (input.birthTime) {
    const [h, m] = input.birthTime.split(":").map(Number);
    hour = h ?? 12;
    minute = m ?? 0;
  }

  return new Date(year, month - 1, day, hour, minute, 0, 0);
}

export { EARTHLY_BRANCHES };
