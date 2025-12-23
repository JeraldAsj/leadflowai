/**
 * ScreenHeader - Page title with stats badge and description
 * @module ScreenHeader
 */

import { Text } from "@/components/ui/text";
import type { ScreenHeaderProps } from "@/types";
import * as React from "react";
import { View } from "react-native";

/**
 * Displays a page header with title, optional stats badge, and description.
 * Used at the top of main screens like Dashboard, Chat, OCR, etc.
 *
 * @example
 * <ScreenHeader
 *   title="Scanner"
 *   statValue={5}
 *   statLabel="Archived"
 *   description="Awaiting capture for real-time ID verification."
 * />
 */
export const ScreenHeader = React.memo(function ScreenHeader({
  title,
  statValue,
  statLabel,
  description,
}: ScreenHeaderProps) {
  return (
    <View className="px-6 pt-12 pb-6">
      <Text className="text-5xl font-black text-foreground tracking-tighter mb-4">
        {title}
      </Text>
      <View className="flex-row items-center gap-4">
        {statValue !== undefined && (
          <View className="bg-primary/10 px-4 py-2 rounded-2xl border border-primary/20 flex-row items-center gap-2">
            <Text className="text-primary font-black text-xl">{statValue}</Text>
            {statLabel && (
              <Text className="text-[10px] font-black text-primary uppercase tracking-widest">
                {statLabel}
              </Text>
            )}
          </View>
        )}
        {description && (
          <Text className="text-xs font-bold text-muted-foreground leading-tight flex-1">
            {description}
          </Text>
        )}
      </View>
    </View>
  );
});
