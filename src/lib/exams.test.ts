import { describe, it, expect } from "vitest";
import {
  EXAMS,
  DEFAULT_EXAM_ID,
  getExam,
  getSubject,
  type ExamId,
} from "./exams";

describe("exam catalogue", () => {
  it("exposes the three supported exam types", () => {
    const ids = EXAMS.map((e) => e.id).sort();
    expect(ids).toEqual(["command", "common-entrance", "isl"]);
  });

  it("defaults to Common Entrance, which is the only seeded exam", () => {
    expect(DEFAULT_EXAM_ID).toBe("common-entrance");
    const seeded = EXAMS.filter((e) => e.available).map((e) => e.id);
    expect(seeded).toEqual(["common-entrance"]);
  });

  it("gives every exam a non-empty subject list", () => {
    for (const exam of EXAMS) {
      expect(exam.subjects.length).toBeGreaterThan(0);
    }
  });

  it("has unique subject ids within each exam", () => {
    for (const exam of EXAMS) {
      const ids = exam.subjects.map((s) => s.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });
});

describe("getExam", () => {
  it("returns the requested exam", () => {
    expect(getExam("isl").id).toBe("isl");
  });

  it("falls back to the first exam for an unknown id", () => {
    expect(getExam("nope" as ExamId).id).toBe(EXAMS[0].id);
  });
});

describe("getSubject", () => {
  it("finds a subject that exists", () => {
    expect(getSubject("common-entrance", "mathematics")?.name).toBe(
      "Mathematics"
    );
  });

  it("returns undefined for a subject that does not exist", () => {
    expect(getSubject("common-entrance", "history")).toBeUndefined();
  });
});
