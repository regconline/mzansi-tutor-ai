import { describe, expect, it } from "vitest";
import { calculateMastery } from "../src/lib/progress/mastery";

describe("calculateMastery", () => {
  it("returns Advanced for 80+", () => expect(calculateMastery(85)).toBe("Advanced"));
  it("returns Developing for 45-64", () => expect(calculateMastery(50)).toBe("Developing"));
});
