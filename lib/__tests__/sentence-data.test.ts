import { describe, it, expect } from "vitest";
import { sentenceGroups } from "../sentence-data";

describe("Sentence Data", () => {
  it("should have at least 5 sentence groups", () => {
    expect(sentenceGroups.length).toBeGreaterThanOrEqual(5);
  });

  it("should have all required sentence group properties", () => {
    sentenceGroups.forEach((group) => {
      expect(group).toHaveProperty("id");
      expect(group).toHaveProperty("title");
      expect(group).toHaveProperty("description");
      expect(group).toHaveProperty("difficulty");
      expect(group).toHaveProperty("category");
      expect(group).toHaveProperty("sentences");
      expect(group).toHaveProperty("icon");
    });
  });

  it("should have valid difficulty levels", () => {
    const validDifficulties = ["beginner", "intermediate", "advanced"];
    sentenceGroups.forEach((group) => {
      expect(validDifficulties).toContain(group.difficulty);
    });
  });

  it("should have sentences in each group", () => {
    sentenceGroups.forEach((group) => {
      expect(group.sentences.length).toBeGreaterThan(0);
    });
  });

  it("should have all required sentence properties", () => {
    sentenceGroups.forEach((group) => {
      group.sentences.forEach((sentence) => {
        expect(sentence).toHaveProperty("id");
        expect(sentence).toHaveProperty("english");
        expect(sentence).toHaveProperty("translation");
        expect(sentence).toHaveProperty("explanation");
        expect(sentence).toHaveProperty("category");
        expect(sentence).toHaveProperty("difficulty");
      });
    });
  });

  it("should have unique sentence IDs", () => {
    const allIds = sentenceGroups.flatMap((g) => g.sentences.map((s) => s.id));
    const uniqueIds = new Set(allIds);
    expect(uniqueIds.size).toBe(allIds.length);
  });

  it("should have unique group IDs", () => {
    const groupIds = sentenceGroups.map((g) => g.id);
    const uniqueGroupIds = new Set(groupIds);
    expect(uniqueGroupIds.size).toBe(groupIds.length);
  });

  it("should have non-empty english text in all sentences", () => {
    sentenceGroups.forEach((group) => {
      group.sentences.forEach((sentence) => {
        expect(sentence.english.length).toBeGreaterThan(0);
      });
    });
  });

  it("should have non-empty translations in all sentences", () => {
    sentenceGroups.forEach((group) => {
      group.sentences.forEach((sentence) => {
        expect(sentence.translation.length).toBeGreaterThan(0);
      });
    });
  });

  it("should have non-empty explanations in all sentences", () => {
    sentenceGroups.forEach((group) => {
      group.sentences.forEach((sentence) => {
        expect(sentence.explanation.length).toBeGreaterThan(0);
      });
    });
  });

  it("should have correct difficulty distribution", () => {
    const beginnerGroups = sentenceGroups.filter((g) => g.difficulty === "beginner");
    const intermediateGroups = sentenceGroups.filter((g) => g.difficulty === "intermediate");
    const advancedGroups = sentenceGroups.filter((g) => g.difficulty === "advanced");

    expect(beginnerGroups.length).toBeGreaterThan(0);
    expect(intermediateGroups.length).toBeGreaterThan(0);
    expect(advancedGroups.length).toBeGreaterThan(0);
  });
});
