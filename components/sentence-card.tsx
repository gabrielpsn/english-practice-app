import React, { useState } from "react";
import { View, Text, Pressable } from "react-native";
import { Sentence } from "@/lib/types";
import { useSettings } from "@/lib/settings-context";
import { cn } from "@/lib/utils";

interface SentenceCardProps {
  sentence: Sentence;
  index: number;
  total: number;
}

const textSizeMap = {
  small: { english: "text-lg", translation: "text-sm", explanation: "text-xs" },
  medium: { english: "text-2xl", translation: "text-base", explanation: "text-sm" },
  large: { english: "text-3xl", translation: "text-lg", explanation: "text-base" },
};

export function SentenceCard({ sentence, index, total }: SentenceCardProps) {
  const [showTranslation, setShowTranslation] = useState(false);
  const [showExplanation, setShowExplanation] = useState(false);
  const { settings } = useSettings();

  const textSizes = textSizeMap[settings.textSize];
  const difficultyColors = {
    beginner: "bg-success",
    intermediate: "bg-warning",
    advanced: "bg-error",
  };

  return (
    <View className="mb-6 rounded-2xl bg-surface p-6 shadow-sm border border-border">
      {/* Header with progress and difficulty */}
      <View className="flex-row items-center justify-between mb-4">
        <Text className="text-xs font-semibold text-muted">
          {index + 1} of {total}
        </Text>
        <View
          className={cn(
            "px-3 py-1 rounded-full",
            difficultyColors[sentence.difficulty]
          )}
        >
          <Text className="text-xs font-semibold text-background capitalize">
            {sentence.difficulty}
          </Text>
        </View>
      </View>

      {/* Main sentence */}
      <View className="mb-6">
        <Text className={cn("font-bold text-foreground", textSizes.english)}>
          {sentence.english}
        </Text>
      </View>

      {/* Translation section */}
      <Pressable
        onPress={() => setShowTranslation(!showTranslation)}
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      >
        <View className="mb-4 p-4 rounded-lg bg-background border border-border">
          <Text className="text-xs font-semibold text-muted mb-2 uppercase">
            Translation
          </Text>
          {showTranslation ? (
            <Text className={cn("text-foreground", textSizes.translation)}>
              {sentence.translation}
            </Text>
          ) : (
            <Text className="text-muted italic">Tap to reveal translation</Text>
          )}
        </View>
      </Pressable>

      {/* Explanation section */}
      <Pressable
        onPress={() => setShowExplanation(!showExplanation)}
        style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
      >
        <View className="p-4 rounded-lg bg-background border border-border">
          <Text className="text-xs font-semibold text-muted mb-2 uppercase">
            Explanation
          </Text>
          {showExplanation ? (
            <Text className={cn("text-foreground leading-relaxed", textSizes.explanation)}>
              {sentence.explanation}
            </Text>
          ) : (
            <Text className="text-muted italic">Tap to reveal explanation</Text>
          )}
        </View>
      </Pressable>

      {/* Category tag */}
      <View className="mt-4">
        <Text className="text-xs text-muted">
          Category: <Text className="font-semibold">{sentence.category}</Text>
        </Text>
      </View>
    </View>
  );
}
