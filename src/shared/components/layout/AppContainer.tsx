import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  View,
} from "react-native";
// ✅ Recommended
import { cn } from "@/src/shared/utils/cn";
import { SafeAreaView } from "react-native-safe-area-context";

// ─────────────────────────────────────────────────────────────────────────────
// DESIGN TOKENS
// ─────────────────────────────────────────────────────────────────────────────

const C = {
  pageBg: "#FFFFFF",
};

// ─────────────────────────────────────────────────────────────────────────────
// APP CONTAINER
// ─────────────────────────────────────────────────────────────────────────────

interface AppContainerProps {
  children: React.ReactNode;
  useScroll?: boolean;
  avoidKeyboard?: boolean;
  className?: string;
  backgroundColor?: string;
  contentContainerClassName?: string;
  scrollPaddingBottom?: number;
}

export const AppContainer = ({
  children,
  useScroll = false,
  avoidKeyboard = false,
  className,
  backgroundColor = C.pageBg,
  contentContainerClassName,
  scrollPaddingBottom,
}: AppContainerProps) => {
  // ───────────────── INNER CONTENT ─────────────────

  const innerContent = useScroll ? (
    <ScrollView
      showsVerticalScrollIndicator={false}
      bounces={false}
      keyboardShouldPersistTaps="handled"
      contentContainerStyle={{
        flexGrow: 1,
        paddingBottom: scrollPaddingBottom ?? (Platform.OS === "ios" ? 36 : 28),
      }}
      className={cn("flex-1", className)}
    >
      <View
        className={cn("", contentContainerClassName)}
        style={{ backgroundColor }}
      >
        {children}
      </View>
    </ScrollView>
  ) : (
    <View className={cn("flex-1", className)} style={{ backgroundColor }}>
      {children}
    </View>
  );

  // ───────────────── WITH KEYBOARD AVOIDING ─────────────────

  const wrappedContent = avoidKeyboard ? (
    <KeyboardAvoidingView
      style={{ flex: 1 }}
      behavior={Platform.OS === "ios" ? "height" : undefined}
      keyboardVerticalOffset={Platform.OS === "ios" ? 0 : 0}
    >
      {innerContent}
    </KeyboardAvoidingView>
  ) : (
    innerContent
  );

  // ───────────────── ROOT ─────────────────

  return (
    <SafeAreaView
      style={{
        flex: 1,
        backgroundColor,
      }}
    >
      <StatusBar
        translucent={true}
        backgroundColor={backgroundColor}
        barStyle="dark-content"
      />
      {wrappedContent}
    </SafeAreaView>
  );
};
