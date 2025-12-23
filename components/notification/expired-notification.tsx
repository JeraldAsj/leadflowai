/**
 * ExpiredNotification - Empty state when notification has expired
 * @module ExpiredNotification
 */

import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import type { ExpiredNotificationProps } from "@/types";
import * as React from "react";
import { SafeAreaView } from "react-native";

/**
 * Displays a simple message when a notification has expired.
 * Shows "Notification expired" text with a "Go Back" button.
 *
 * @example
 * if (!lead) return <ExpiredNotification onGoBack={() => router.back()} />;
 */
export const ExpiredNotification = React.memo(function ExpiredNotification({
  onGoBack,
}: ExpiredNotificationProps) {
  return (
    <SafeAreaView className="flex-1 bg-background items-center justify-center">
      <Text className="text-muted-foreground">Notification expired</Text>
      <Button variant="ghost" onPress={onGoBack} className="mt-4">
        Go Back
      </Button>
    </SafeAreaView>
  );
});
