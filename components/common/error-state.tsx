/**
 * ErrorState - Error display with icon and retry button
 * @module ErrorState
 */

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import type { ErrorStateProps } from "@/types";
import * as React from "react";
import { SafeAreaView, View } from "react-native";

/**
 * A full-screen error state with icon, message, and optional retry button.
 * Used when data fails to load or an error occurs.
 *
 * @example
 * <ErrorState
 *   icon={MapPin}
 *   title="Location Lost"
 *   message="Unable to determine your location."
 *   onRetry={refresh}
 *   retryLabel="Retry Connection"
 * />
 */
export const ErrorState = React.memo(function ErrorState({
  icon,
  title,
  message,
  onRetry,
  retryLabel = "Retry",
}: ErrorStateProps) {
  return (
    <SafeAreaView className="flex-1 bg-background items-center justify-center p-8">
      <View className="bg-destructive/10 p-8 rounded-[48px] mb-8 border border-destructive/20 shadow-2xl">
        <Icon as={icon} size={48} className="text-destructive" />
      </View>
      <Text className="text-3xl font-black text-foreground text-center mb-3 tracking-tighter">
        {title}
      </Text>
      <Text className="text-muted-foreground text-center mb-10 px-6 font-medium leading-relaxed">
        {message}
      </Text>
      {onRetry && (
        <Button
          variant="premium"
          onPress={onRetry}
          className="w-full h-16 rounded-2xl shadow-xl"
        >
          {retryLabel}
        </Button>
      )}
    </SafeAreaView>
  );
});
