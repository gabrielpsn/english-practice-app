import React from "react";
import { View, Text, Pressable } from "react-native";
import { SentenceGroup } from "@/lib/types";
import { IconSymbol } from "@/components/ui/icon-symbol";
import { useColors } from "@/hooks/use-colors";
import { cn } from "@/lib/utils";

interface SentenceGroupCardProps {
  group: SentenceGroup;
  onPress: () => void;
}

const difficultyColors = {
  beginner: "bg-success",
  intermediate: "bg-warning",
  advanced: "bg-error",
};

export function SentenceGroupCard({ group, onPress }: SentenceGroupCardProps) {
  const colors = useColors();

  return (
    <Pressable
      onPress={onPress}
      style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
    >
      <View className="mb-4 rounded-2xl bg-surface p-5 border border-border shadow-sm">
        {/* Header with icon and difficulty badge */}
        <View className="flex-row items-start justify-between mb-3">
          <View className="flex-row items-center gap-3 flex-1">
            <View className="w-12 h-12 rounded-full bg-primary items-center justify-center">
              <IconSymbol
                name={group.icon as any}
                size={24}
                color={colors.background}
              />
            </View>
            <View className="flex-1">
              <Text className="text-lg font-bold text-foreground mb-1">
                {group.title}
              </Text>
              <Text className="text-xs text-muted">{group.category}</Text>
            </View>
          </View>
          <View
            className={cn(
              "px-3 py-1 rounded-full",
              difficultyColors[group.difficulty]
            )}
          >
            <Text className="text-xs font-semibold text-background capitalize">
              {group.difficulty}
            </Text>
          </View>
        </View>

        {/* Description */}
        <Text className="text-sm text-muted mb-3 leading-relaxed">
          {group.description}
        </Text>

        {/* Preview of first sentence */}
        <View className="p-3 rounded-lg bg-background border border-border mb-3">
          <Text className="text-xs font-semibold text-muted mb-1">Preview</Text>
          <Text className="text-sm text-foreground font-medium" numberOfLines={2}>
            {group.sentences[0]?.english || "No sentences available"}
          </Text>
        </View>

        {/* Sentence count */}
        <View className="flex-row items-center justify-between">
          <Text className="text-xs text-muted">
            <Text className="font-semibold text-foreground">
              {group.sentences.length}
            </Text>{" "}
            sentences
          </Text>
          <Text className="text-primary font-semibold">→</Text>
        </View>
      </View>
    </Pressable>
  );
}
