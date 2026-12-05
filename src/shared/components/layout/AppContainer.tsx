import React from "react";
import {
  KeyboardAvoidingView,
  Platform,
  ScrollView,
  StatusBar,
  View,
  useWindowDimensions,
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

const LARGE_SCREEN_BREAKPOINT = 768;
const LARGE_SCREEN_MAX_WIDTH = 640;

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
  /** Batasi lebar konten & tengahkan di layar tablet/desktop (>=768px). Default true. */
  centerOnLargeScreens?: boolean;
}

export const AppContainer = ({
  children,
  useScroll = false,
  avoidKeyboard = false,
  className,
  backgroundColor = C.pageBg,
  contentContainerClassName,
  scrollPaddingBottom,
  centerOnLargeScreens = true,
}: AppContainerProps) => {
  const { width } = useWindowDimensions();
  const isLargeScreen = centerOnLargeScreens && width >= LARGE_SCREEN_BREAKPOINT;

  const content = isLargeScreen ? (
    <View style={{ flex: 1, width: "100%", maxWidth: LARGE_SCREEN_MAX_WIDTH, alignSelf: "center" }}>
      {children}
    </View>
  ) : (
    children
  );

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
        {content}
      </View>
    </ScrollView>
  ) : (
    <View className={cn("flex-1", className)} style={{ backgroundColor }}>
      {content}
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
