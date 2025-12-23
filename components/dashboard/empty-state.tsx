/**
 * EmptyState - Empty list placeholder
 * @module EmptyState
 */

import { Text } from "@/components/ui/text";
import type { EmptyStateProps } from "@/types";
import * as React from "react";
import { View } from "react-native";

/**
 * Empty state placeholder for lists with no data.
 *
 * @example
 * <EmptyState
 *   icon="📭"
 *   title="No leads found"
 *   description="Try adjusting your filters"
 * />
 */
export const EmptyState = React.memo(function EmptyState({
  icon = "📭",
  title,
  description,
}: EmptyStateProps) {
  return (
    <View className="flex-1 items-center justify-center p-12">
      <View className="items-center justify-center p-12 bg-white/5 rounded-[48px] border border-white/10 border-dashed">
        <View className="mb-6 opacity-20">
          {typeof icon === "string" ? (
            <Text className="text-6xl">{icon}</Text>
          ) : (
            icon
          )}
        </View>
      </View>
      <Text className="text-2xl font-black text-foreground text-center mb-2 tracking-tighter">
        {title}
      </Text>
      <Text className="text-muted-foreground text-center font-medium leading-relaxed uppercase text-[10px] tracking-widest opacity-60">
        {description}
      </Text>
    </View>
  );
});
