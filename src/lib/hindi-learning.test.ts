import { describe, expect, it } from "vitest";
import { isCorrectHindiAnswer } from "./hindi-learning";

describe("Class 6 Hindi practice", () => {
  it("accepts the person’s name as the correct answer", () => {
    expect(isCorrectHindiAnswer("rahul")).toBe(true);
  });

  it("does not accept the place or action as the person’s name", () => {
    expect(isCorrectHindiAnswer("bagicha")).toBe(false);
    expect(isCorrectHindiAnswer("khelta")).toBe(false);
  });
});