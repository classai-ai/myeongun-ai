import { describe, expect, it } from "vitest";
import { calculateManseryeok } from "../index";
import type { BirthInput } from "@/lib/types/manseryeok";
import { calculateYearPillar, calculateMonthPillar } from "../pillars";
import { getIpchun, getSolarTermByName } from "../solar-terms";

function baseInput(overrides: Partial<BirthInput> = {}): BirthInput {
  return {
    birthDate: "1990-05-15",
    birthTime: "09:30",
    calendarType: "solar",
    isLeapMonth: false,
    gender: "male",
    birthLocation: "Seoul",
    birthTimeMode: "exact",
    ...overrides,
  };
}

describe("calculateManseryeok", () => {
  it("returns four pillars with ten gods and luck cycles", () => {
    const result = calculateManseryeok(baseInput());
    expect(result.fourPillars.year.heavenlyStem).toBeTruthy();
    expect(result.fourPillars.day.heavenlyStem).toBeTruthy();
    expect(result.tenGods.length).toBeGreaterThan(0);
    expect(result.luckCycles.daeun.length).toBeGreaterThan(0);
  });

  it("handles unknown birth time without hour pillar", () => {
    const result = calculateManseryeok(
      baseInput({ birthTimeMode: "unknown", birthTime: null })
    );
    expect(result.fourPillars.hour).toBeNull();
  });

  it("uses previous year pillar before ipchun", () => {
    const ipchun = getIpchun(2026);
    const before = new Date(ipchun.getTime() - 60 * 60 * 1000);
    const after = new Date(ipchun.getTime() + 60 * 60 * 1000);

    const yearBefore = calculateYearPillar(before);
    const yearAfter = calculateYearPillar(after);
    expect(yearBefore.heavenlyStem).not.toBe(yearAfter.heavenlyStem);
  });

  it("uses previous month branch before gyeongchip", () => {
    const gyeongchip = getSolarTermByName(2026, "경칩");
    const before = new Date(gyeongchip.getTime() - 60 * 60 * 1000);
    const after = new Date(gyeongchip.getTime() + 60 * 60 * 1000);

    const monthBefore = calculateMonthPillar(before, "을");
    const monthAfter = calculateMonthPillar(after, "을");
    expect(monthBefore.earthlyBranch).not.toBe(monthAfter.earthlyBranch);
  });

  it("determines daeun direction by gender and year stem", () => {
    const yangMale = calculateManseryeok(
      baseInput({ gender: "male", birthDate: "1984-03-01" })
    );
    expect(yangMale.luckCycles.direction).toBe("순행");

    const yangFemale = calculateManseryeok(
      baseInput({ gender: "female", birthDate: "1984-03-01" })
    );
    expect(yangFemale.luckCycles.direction).toBe("역행");
  });
});
