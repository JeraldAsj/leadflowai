/**
 * LoadingState - Full-screen loading indicator
 * @module LoadingState
 */

import { Text } from "@/components/ui/text";
import type { LoadingStateProps } from "@/types";
import * as React from "react";
import { ActivityIndicator, SafeAreaView } from "react-native";

/**
 * A full-screen loading state with spinner and message.
 * Used when waiting for data or location.
 *
 * @example
 * if (isLoading) return <LoadingState message="Locating..." />;
 */
export const LoadingState = React.memo(function LoadingState({
  message = "Loading...",
}: LoadingStateProps) {
  return (
    <SafeAreaView className="flex-1 bg-background items-center justify-center">
      <ActivityIndicator size="large" color="hsl(199, 65%, 50%)" />
      <Text className="text-sm font-black text-muted-foreground mt-8 uppercase tracking-[4px]">
        {message}
      </Text>
    </SafeAreaView>
  );
});
