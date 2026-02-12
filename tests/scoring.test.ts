import { describe, expect, it } from "vitest";
import { scoreQuiz } from "../src/lib/progress/scoring";

describe("scoreQuiz", () => {
  it("scores case-insensitive answers", () => {
    const score = scoreQuiz([{ id: "q1", answer: "Cape Town", marks: 2 }], { q1: "cape town" });
    expect(score).toBe(100);
  });
});
