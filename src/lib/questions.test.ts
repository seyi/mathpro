import { describe, it, expect } from "vitest";
import { getQuestions } from "./questions";
import { getExam } from "./exams";

describe("question bank", () => {
  it("returns questions for the seeded Common Entrance exam", () => {
    expect(getQuestions("common-entrance").length).toBeGreaterThan(0);
  });

  it("filters by subject when a subjectId is given", () => {
    const maths = getQuestions("common-entrance", "mathematics");
    expect(maths.length).toBeGreaterThan(0);
    expect(maths.every((q) => q.subjectId === "mathematics")).toBe(true);
  });

  it("returns an empty list for an unknown subject", () => {
    expect(getQuestions("common-entrance", "does-not-exist")).toEqual([]);
  });

  it("seeds at least one question for every Common Entrance subject", () => {
    for (const subject of getExam("common-entrance").subjects) {
      expect(
        getQuestions("common-entrance", subject.id).length,
        `expected questions for subject "${subject.id}"`
      ).toBeGreaterThan(0);
    }
  });

  it("every question is well-formed (4 options, valid correct index, unique id)", () => {
    const all = getQuestions("common-entrance");
    const seen = new Set<string>();
    for (const q of all) {
      expect(q.options.length).toBe(4);
      expect(q.correctIndex).toBeGreaterThanOrEqual(0);
      expect(q.correctIndex).toBeLessThan(q.options.length);
      expect(q.explanation.trim().length).toBeGreaterThan(0);
      expect(seen.has(q.id), `duplicate question id "${q.id}"`).toBe(false);
      seen.add(q.id);
    }
  });
});
