import { describe, it, expect } from "vitest";
import { pickHeroVariant, fillTokens, HERO_MARKETS } from "@/lib/heroVariants";

// 2026-12-06 is a Sunday; offset days from it.
const at = (dayOffset: number, h: number, m = 0) => new Date(2026, 11, 6 + dayOffset, h, m);

describe("pickHeroVariant", () => {
  it("late night wins over every day", () => {
    expect(pickHeroVariant(at(1, 23))).toBe(6);
    expect(pickHeroVariant(at(0, 4, 59))).toBe(6);
    expect(pickHeroVariant(at(0, 22))).toBe(6);
  });
  it("Sunday 16:00-21:59", () => {
    expect(pickHeroVariant(at(0, 16))).toBe(10);
    expect(pickHeroVariant(at(0, 21, 59))).toBe(10);
  });
  it("Monday, Friday, Saturday", () => {
    expect(pickHeroVariant(at(1, 9))).toBe(7);
    expect(pickHeroVariant(at(5, 13))).toBe(8);
    expect(pickHeroVariant(at(6, 19))).toBe(9);
  });
  it("time-of-day slots on other days", () => {
    expect(pickHeroVariant(at(2, 5))).toBe(2);
    expect(pickHeroVariant(at(2, 12))).toBe(3);
    expect(pickHeroVariant(at(3, 15))).toBe(4);
    expect(pickHeroVariant(at(4, 18))).toBe(5);
    expect(pickHeroVariant(at(0, 10))).toBe(2); // Sunday morning
  });
  it("fills tokens", () => {
    expect(fillTokens("{nationality} from {price}", HERO_MARKETS.uganda)).toBe("Ugandan from UGX 30,000");
  });
});
