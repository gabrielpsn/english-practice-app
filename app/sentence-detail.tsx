import React, { useState } from "react";
import { ScrollView, View, Text, Pressable, FlatList } from "react-native";
import { useLocalSearchParams, useRouter } from "expo-router";
import { ScreenContainer } from "@/components/screen-container";
import { SentenceCard } from "@/components/sentence-card";
import { sentenceGroups } from "@/lib/sentence-data";
import { useColors } from "@/hooks/use-colors";

export default function SentenceDetailScreen() {
  const router = useRouter();
  const colors = useColors();
  const { groupId } = useLocalSearchParams<{ groupId: string }>();
  const [currentGroupIndex, setCurrentGroupIndex] = useState(0);

  // Find the current group
  const currentGroup = sentenceGroups.find((g) => g.id === groupId);
  const currentGroupIndexInArray = sentenceGroups.findIndex((g) => g.id === groupId);

  if (!currentGroup) {
    return (
      <ScreenContainer className="items-center justify-center">
        <Text className="text-lg text-foreground">Group not found</Text>
      </ScreenContainer>
    );
  }

  const handlePrevious = () => {
    if (currentGroupIndexInArray > 0) {
      const prevGroup = sentenceGroups[currentGroupIndexInArray - 1];
      router.setParams({ groupId: prevGroup.id });
    }
  };

  const handleNext = () => {
    if (currentGroupIndexInArray < sentenceGroups.length - 1) {
      const nextGroup = sentenceGroups[currentGroupIndexInArray + 1];
      router.setParams({ groupId: nextGroup.id });
    }
  };

  const canGoPrevious = currentGroupIndexInArray > 0;
  const canGoNext = currentGroupIndexInArray < sentenceGroups.length - 1;

  return (
    <ScreenContainer className="p-0">
      <FlatList
        data={currentGroup.sentences}
        keyExtractor={(item) => item.id}
        contentContainerStyle={{ paddingHorizontal: 24, paddingVertical: 16 }}
        ListHeaderComponent={
          <View className="mb-6">
            {/* Header */}
            <Pressable
              onPress={() => router.back()}
              style={({ pressed }) => [{ opacity: pressed ? 0.6 : 1 }]}
              className="mb-4"
            >
              <Text className="text-primary font-semibold">← Back</Text>
            </Pressable>

            {/* Title and description */}
            <Text className="text-3xl font-bold text-foreground mb-2">
              {currentGroup.title}
            </Text>
            <Text className="text-base text-muted mb-4">
              {currentGroup.description}
            </Text>

            {/* Group progress */}
            <View className="flex-row items-center gap-2 mb-6">
              <View className="flex-1 h-2 bg-border rounded-full overflow-hidden">
                <View
                  className="h-full bg-primary"
                  style={{
                    width: `${((currentGroupIndexInArray + 1) / sentenceGroups.length) * 100}%`,
                  }}
                />
              </View>
              <Text className="text-xs text-muted font-semibold">
                {currentGroupIndexInArray + 1}/{sentenceGroups.length}
              </Text>
            </View>
          </View>
        }
        renderItem={({ item, index }) => (
          <SentenceCard
            sentence={item}
            index={index}
            total={currentGroup.sentences.length}
          />
        )}
        ListFooterComponent={
          <View className="mt-6 mb-8">
            {/* Navigation buttons */}
            <View className="flex-row gap-4">
              <Pressable
                onPress={handlePrevious}
                disabled={!canGoPrevious}
                style={({ pressed }) => [
                  {
                    opacity: pressed && canGoPrevious ? 0.8 : canGoPrevious ? 1 : 0.5,
                  },
                ]}
                className="flex-1 py-3 px-4 rounded-lg bg-surface border border-border items-center"
              >
                <Text
                  className={`font-semibold ${
                    canGoPrevious ? "text-foreground" : "text-muted"
                  }`}
                >
                  ← Previous
                </Text>
              </Pressable>

              <Pressable
                onPress={handleNext}
                disabled={!canGoNext}
                style={({ pressed }) => [
                  {
                    opacity: pressed && canGoNext ? 0.8 : canGoNext ? 1 : 0.5,
                  },
                ]}
                className="flex-1 py-3 px-4 rounded-lg bg-primary items-center"
              >
                <Text className={`font-semibold ${canGoNext ? "text-background" : "text-muted"}`}>
                  Next →
                </Text>
              </Pressable>
            </View>
          </View>
        }
      />
    </ScreenContainer>
  );
}
