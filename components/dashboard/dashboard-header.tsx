/**
 * DashboardHeader - Header with lead count
 * @module DashboardHeader
 */

import { Text } from "@/components/ui/text";
import type { DashboardHeaderProps } from "@/types";
import * as React from "react";
import { View } from "react-native";

/**
 * Dashboard header showing title and lead counts.
 *
 * @example
 * <DashboardHeader totalCount={100} filteredCount={25} />
 */
export const DashboardHeader = React.memo(function DashboardHeader({
  totalCount,
  filteredCount,
}: DashboardHeaderProps) {
  return (
    <View className="px-6 pt-12 pb-6">
      <Text className="text-5xl font-black text-foreground tracking-tighter mb-4">
        Leads
      </Text>

      <View className="flex-row items-center gap-4">
        <View className="bg-primary/10 px-4 py-2 rounded-2xl border border-primary/20 flex-row items-center gap-2">
          <Text className="text-primary font-black text-xl">
            {filteredCount}
          </Text>
          <Text className="text-[10px] font-black text-primary uppercase tracking-widest">
            Qualified
          </Text>
        </View>
        <Text className="text-xs font-bold text-muted-foreground leading-tight flex-1">
          System found {totalCount} total entries in your local perimeter.
        </Text>
      </View>
    </View>
  );
});
