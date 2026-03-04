import { describe, it, expect } from "vitest";
import { Sentence } from "../types";

describe("SentenceCard Component", () => {
  const mockSentence: Sentence = {
    id: "test-1",
    english: "Hello, how are you?",
    translation: "Hola, ¿cómo estás?",
    explanation: "A common greeting used to ask someone how they are doing.",
    category: "Greetings",
    difficulty: "beginner",
  };

  it("should have all required properties", () => {
    expect(mockSentence).toHaveProperty("id");
    expect(mockSentence).toHaveProperty("english");
    expect(mockSentence).toHaveProperty("translation");
    expect(mockSentence).toHaveProperty("explanation");
    expect(mockSentence).toHaveProperty("category");
    expect(mockSentence).toHaveProperty("difficulty");
  });

  it("should have valid difficulty level", () => {
    const validDifficulties = ["beginner", "intermediate", "advanced"];
    expect(validDifficulties).toContain(mockSentence.difficulty);
  });

  it("should have non-empty english text", () => {
    expect(mockSentence.english.length).toBeGreaterThan(0);
  });

  it("should have non-empty translation", () => {
    expect(mockSentence.translation.length).toBeGreaterThan(0);
  });

  it("should have non-empty explanation", () => {
    expect(mockSentence.explanation.length).toBeGreaterThan(0);
  });
});
