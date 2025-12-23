/**
 * Dashboard Screen - Lead Allocation Dashboard (Task 5)
 * Container component - handles state and business logic
 */

import {
  DashboardHeader,
  EmptyState,
  SortFilterBar,
} from "@/components/dashboard/DashboardComponents";
import { LeadCard } from "@/components/leads/LeadCard";
import { useLeads, useLocation, type SortBy, type SortOrder } from "@/hooks";
import type { Lead } from "@/types";
import { useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, SafeAreaView, View } from "react-native";

export default function DashboardScreen() {
  const router = useRouter();
  const { coords } = useLocation();

  // Filter/sort state
  const [sortBy, setSortBy] = useState<SortBy>("score");
  const [sortOrder, setSortOrder] = useState<SortOrder>("desc");
  const [filterEnabled, setFilterEnabled] = useState(false);

  // Get leads with filters applied
  const { leads, bestMatch, totalCount, filteredCount } = useLeads({
    userLocation: coords,
    minMatchScore: filterEnabled ? 70 : 0,
    sortBy,
    sortOrder,
  });

  // Debug logging
  useEffect(() => {
    console.log("Sort state changed:", {
      sortBy,
      sortOrder,
      leadsCount: leads.length,
    });
  }, [sortBy, sortOrder, leads]);

  const handleLeadPress = (lead: Lead) => {
    router.push(`/lead/${lead.id}`);
  };

  const renderLead = ({
    item,
  }: {
    item: Lead & { distance: number | null };
  }) => (
    <View className="px-4 mb-3">
      <LeadCard
        lead={item}
        distance={item.distance}
        isBestMatch={bestMatch?.id === item.id}
        onPress={() => handleLeadPress(item)}
      />
    </View>
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <FlatList
        data={leads}
        keyExtractor={(item) => item.id}
        renderItem={renderLead}
        extraData={{ sortBy, sortOrder, filterEnabled }}
        ListHeaderComponent={
          <>
            <DashboardHeader
              totalCount={totalCount}
              filteredCount={filteredCount}
            />
            <SortFilterBar
              sortBy={sortBy}
              sortOrder={sortOrder}
              onSortByChange={setSortBy}
              onSortOrderChange={setSortOrder}
              filterEnabled={filterEnabled}
              onFilterChange={setFilterEnabled}
              filterThreshold={70}
            />
            <View className="h-6" />
          </>
        }
        ListEmptyComponent={
          <EmptyState
            icon="🔎"
            title="Archives Unmatched"
            description={
              filterEnabled
                ? "Try recalibrating precision thresholds"
                : "No active signals in your current sector"
            }
          />
        }
        contentContainerStyle={{ paddingBottom: 120 }}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}
