/**
 * Dashboard components - Sort/Filter controls, Header, Empty State
 */

import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import type { SortBy, SortOrder } from "@/hooks/useLeads";
import { cn } from "@/lib/utils";
import { LayoutGrid, ListFilter, SlidersHorizontal } from "lucide-react-native";
import * as React from "react";
import { Switch, TouchableOpacity, View } from "react-native";

interface SortFilterBarProps {
  sortBy: SortBy;
  sortOrder: SortOrder;
  onSortByChange: (sortBy: SortBy) => void;
  onSortOrderChange: (order: SortOrder) => void;
  filterEnabled: boolean;
  onFilterChange: (enabled: boolean) => void;
  filterThreshold?: number;
}

export function SortFilterBar({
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
}

interface DashboardHeaderProps {
  totalCount: number;
  filteredCount: number;
}

export function DashboardHeader({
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
}

interface EmptyStateProps {
  icon?: React.ReactNode;
  title: string;
  description: string;
}

export function EmptyState({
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
}
