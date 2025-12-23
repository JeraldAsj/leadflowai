/**
 * SortFilterBar - Sort and filter controls for dashboard
 * @module SortFilterBar
 */

import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { SortFilterBarProps } from "@/types";
import { LayoutGrid, ListFilter, SlidersHorizontal } from "lucide-react-native";
import * as React from "react";
import { Switch, TouchableOpacity, View } from "react-native";

/**
 * Sort and filter controls for the dashboard.
 * Includes score/distance sorting and precision filter toggle.
 *
 * @example
 * <SortFilterBar
 *   sortBy="score"
 *   sortOrder="desc"
 *   onSortByChange={setSortBy}
 *   onSortOrderChange={setSortOrder}
 *   filterEnabled={filterEnabled}
 *   onFilterChange={setFilterEnabled}
 * />
 */
export const SortFilterBar = React.memo(function SortFilterBar({
  sortBy,
  sortOrder,
  onSortByChange,
  onSortOrderChange,
  filterEnabled,
  onFilterChange,
  filterThreshold = 70,
}: SortFilterBarProps) {
  return (
    <View className="px-6 py-2 gap-4">
      <View className="flex-row items-center justify-between">
        <View className="bg-white/5 p-1 rounded-2xl flex-row border border-white/10">
          <TouchableOpacity
            onPress={() => onSortByChange("score")}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 12,
              backgroundColor:
                sortBy === "score" ? "hsl(199, 65%, 50%)" : "transparent",
            }}
          >
            <Icon
              as={LayoutGrid}
              size={14}
              className={
                sortBy === "score"
                  ? "text-primary-foreground"
                  : "text-muted-foreground"
              }
            />
            <Text
              className={cn(
                "text-xs font-black uppercase tracking-widest",
                sortBy === "score"
                  ? "text-primary-foreground"
                  : "text-muted-foreground"
              )}
            >
              Score
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            onPress={() => onSortByChange("distance")}
            style={{
              flexDirection: "row",
              alignItems: "center",
              gap: 8,
              paddingHorizontal: 16,
              paddingVertical: 8,
              borderRadius: 12,
              backgroundColor:
                sortBy === "distance" ? "hsl(199, 65%, 50%)" : "transparent",
            }}
          >
            <Icon
              as={ListFilter}
              size={14}
              className={
                sortBy === "distance"
                  ? "text-primary-foreground"
                  : "text-muted-foreground"
              }
            />
            <Text
              className={cn(
                "text-xs font-black uppercase tracking-widest",
                sortBy === "distance"
                  ? "text-primary-foreground"
                  : "text-muted-foreground"
              )}
            >
              Range
            </Text>
          </TouchableOpacity>
        </View>

        <TouchableOpacity
          onPress={() =>
            onSortOrderChange(sortOrder === "asc" ? "desc" : "asc")
          }
          style={{
            height: 40,
            width: 40,
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 12,
            backgroundColor: "rgba(255, 255, 255, 0.05)",
            borderWidth: 1,
            borderColor: "rgba(255, 255, 255, 0.1)",
          }}
        >
          <Text className="text-foreground font-black text-lg">
            {sortOrder === "asc" ? "↑" : "↓"}
          </Text>
        </TouchableOpacity>
      </View>

      <TouchableOpacity
        onPress={() => onFilterChange(!filterEnabled)}
        style={{
          flexDirection: "row",
          alignItems: "center",
          justifyContent: "space-between",
          padding: 20,
          borderRadius: 32,
          borderWidth: 1,
          backgroundColor: filterEnabled
            ? "rgba(75, 135, 163, 0.1)"
            : "rgba(255, 255, 255, 0.05)",
          borderColor: filterEnabled
            ? "rgba(75, 135, 163, 0.3)"
            : "rgba(255, 255, 255, 0.1)",
        }}
      >
        <View className="flex-row items-center gap-3">
          <View
            style={{
              padding: 8,
              borderRadius: 12,
              backgroundColor: filterEnabled
                ? "rgba(75, 135, 163, 0.2)"
                : "rgba(255, 255, 255, 0.1)",
            }}
          >
            <Icon
              as={SlidersHorizontal}
              size={16}
              className={
                filterEnabled ? "text-primary" : "text-muted-foreground"
              }
            />
          </View>
          <View>
            <Text className="text-sm font-black text-foreground tracking-tight">
              Precision Scan
            </Text>
            <Text className="text-[10px] font-bold text-muted-foreground uppercase opacity-70">
              Threshold: {filterThreshold}%+
            </Text>
          </View>
        </View>
        <Switch
          value={filterEnabled}
          onValueChange={onFilterChange}
          trackColor={{
            false: "#27272a",
            true: "hsl(199, 65%, 50%)",
          }}
          thumbColor={filterEnabled ? "#fff" : "#71717a"}
        />
      </TouchableOpacity>
    </View>
  );
});
