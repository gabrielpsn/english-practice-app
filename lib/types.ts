/**
 * Type definitions for the English Conversation Practice App
 */

export type DifficultyLevel = "beginner" | "intermediate" | "advanced";

export interface Sentence {
  id: string;
  english: string;
  translation: string;
  explanation: string;
  category: string;
  difficulty: DifficultyLevel;
}

export interface SentenceGroup {
  id: string;
  title: string;
  description: string;
  difficulty: DifficultyLevel;
  category: string;
  sentences: Sentence[];
  icon: string; // Icon name from icon-symbol.tsx
}

export interface AppSettings {
  theme: "light" | "dark" | "auto";
  textSize: "small" | "medium" | "large";
  language: "en" | "es" | "fr" | "de" | "pt" | "ja" | "zh";
}
