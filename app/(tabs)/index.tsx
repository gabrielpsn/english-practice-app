import { ScrollView, View, Text, RefreshControl } from "react-native";
import { useRouter } from "expo-router";
import { useState } from "react";

import { ScreenContainer } from "@/components/screen-container";
import { SentenceGroupCard } from "@/components/sentence-group-card";
import { sentenceGroups } from "@/lib/sentence-data";
import { useColors } from "@/hooks/use-colors";

export default function HomeScreen() {
  const router = useRouter();
  const colors = useColors();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = () => {
    setRefreshing(true);
    // Simulate refresh delay
    setTimeout(() => {
      setRefreshing(false);
    }, 500);
  };

  const handleGroupPress = (groupId: string) => {
    router.push({
      pathname: "/sentence-detail",
      params: { groupId },
    });
  };

  return (
    <ScreenContainer className="p-0">
      <ScrollView
        contentContainerStyle={{ flexGrow: 1 }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor={colors.primary}
          />
        }
      >
        {/* Header */}
        <View className="px-6 pt-6 pb-4">
          <Text className="text-4xl font-bold text-foreground mb-2">
            English Practice
          </Text>
          <Text className="text-base text-muted">
            Learn conversation through structured sentences
          </Text>
        </View>

        {/* Sentence Groups */}
        <View className="px-6 pb-6">
          {sentenceGroups.map((group) => (
            <SentenceGroupCard
              key={group.id}
              group={group}
              onPress={() => handleGroupPress(group.id)}
            />
          ))}
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
