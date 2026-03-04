import React from "react";
import { ScrollView, View, Text, Pressable, Switch } from "react-native";
import { ScreenContainer } from "@/components/screen-container";
import { useSettings } from "@/lib/settings-context";
import { useColorScheme } from "@/hooks/use-color-scheme";
import { useColors } from "@/hooks/use-colors";

const languages = [
  { code: "en", name: "English" },
  { code: "es", name: "Spanish" },
  { code: "fr", name: "French" },
  { code: "de", name: "German" },
  { code: "pt", name: "Portuguese" },
  { code: "ja", name: "Japanese" },
  { code: "zh", name: "Chinese" },
];

const textSizes = [
  { value: "small", label: "Small" },
  { value: "medium", label: "Medium" },
  { value: "large", label: "Large" },
];

export default function SettingsScreen() {
  const { settings, updateSettings } = useSettings();
  const colorScheme = useColorScheme();
  const colors = useColors();

  const isDarkMode = settings.theme === "dark" || (settings.theme === "auto" && colorScheme === "dark");

  const handleThemeToggle = async () => {
    const newTheme = isDarkMode ? "light" : "dark";
    await updateSettings({ theme: newTheme });
  };

  const handleLanguageChange = async (langCode: string) => {
    await updateSettings({ language: langCode as any });
  };

  const handleTextSizeChange = async (size: string) => {
    await updateSettings({ textSize: size as any });
  };

  return (
    <ScreenContainer className="p-0">
      <ScrollView contentContainerStyle={{ flexGrow: 1 }}>
        {/* Header */}
        <View className="px-6 pt-6 pb-4">
          <Text className="text-4xl font-bold text-foreground">Settings</Text>
        </View>

        {/* Theme Section */}
        <View className="px-6 py-4">
          <Text className="text-lg font-semibold text-foreground mb-4">Appearance</Text>

          <View className="bg-surface rounded-2xl p-4 border border-border mb-4">
            <View className="flex-row items-center justify-between">
              <View className="flex-1">
                <Text className="text-base font-semibold text-foreground">Dark Mode</Text>
                <Text className="text-sm text-muted mt-1">
                  {isDarkMode ? "Enabled" : "Disabled"}
                </Text>
              </View>
              <Switch
                value={isDarkMode}
                onValueChange={handleThemeToggle}
                trackColor={{ false: colors.border, true: colors.primary }}
                thumbColor={colors.background}
              />
            </View>
          </View>

          {/* Text Size Section */}
          <Text className="text-lg font-semibold text-foreground mb-4">Text Size</Text>
          <View className="gap-2 mb-6">
            {textSizes.map((size) => (
              <Pressable
                key={size.value}
                onPress={() => handleTextSizeChange(size.value)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              >
                <View
                  className={`p-4 rounded-lg border ${
                    settings.textSize === size.value
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  }`}
                >
                  <Text
                    className={`font-semibold ${
                      settings.textSize === size.value
                        ? "text-background"
                        : "text-foreground"
                    }`}
                  >
                    {size.label}
                  </Text>
                  <Text
                    className={`text-sm mt-1 ${
                      settings.textSize === size.value
                        ? "text-background opacity-80"
                        : "text-muted"
                    }`}
                  >
                    {size.value === "small"
                      ? "Compact view"
                      : size.value === "medium"
                        ? "Standard view"
                        : "Large text"}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>

          {/* Language Section */}
          <Text className="text-lg font-semibold text-foreground mb-4">
            Translation Language
          </Text>
          <View className="gap-2 mb-6">
            {languages.map((lang) => (
              <Pressable
                key={lang.code}
                onPress={() => handleLanguageChange(lang.code)}
                style={({ pressed }) => [{ opacity: pressed ? 0.7 : 1 }]}
              >
                <View
                  className={`p-4 rounded-lg border ${
                    settings.language === lang.code
                      ? "bg-primary border-primary"
                      : "bg-surface border-border"
                  }`}
                >
                  <Text
                    className={`font-semibold ${
                      settings.language === lang.code
                        ? "text-background"
                        : "text-foreground"
                    }`}
                  >
                    {lang.name}
                  </Text>
                </View>
              </Pressable>
            ))}
          </View>

          {/* About Section */}
          <View className="bg-surface rounded-2xl p-4 border border-border">
            <Text className="text-base font-semibold text-foreground mb-2">About</Text>
            <Text className="text-sm text-muted leading-relaxed">
              English Conversation Practice App v1.0.0
            </Text>
            <Text className="text-sm text-muted mt-3 leading-relaxed">
              Learn English through structured sentences with translations and explanations.
            </Text>
          </View>
        </View>
      </ScrollView>
    </ScreenContainer>
  );
}
