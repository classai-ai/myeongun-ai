declare module "korean-lunar-calendar" {
  export default class KoreanLunarCalendar {
    setLunarDate(
      year: number,
      month: number,
      day: number,
      isLeapMonth?: boolean
    ): void;
    setSolarDate(year: number, month: number, day: number): void;
    getSolarCalendar(): { year: number; month: number; day: number } | null;
    getLunarCalendar(): {
      year: number;
      month: number;
      day: number;
      isLeapMonth: boolean;
    } | null;
  }
}
