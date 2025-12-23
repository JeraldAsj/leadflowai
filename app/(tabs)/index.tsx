/**
 * Dashboard Screen - Lead Allocation Dashboard (Task 5)
 * Container component - handles state and business logic
 */

import {
  DashboardHeader,
  EmptyState,
  SortFilterBar,
} from "@/components/dashboard";
import { LeadCard } from "@/components/leads";
import { useLeads, useLocation, type SortBy, type SortOrder } from "@/hooks";
import type { Lead } from "@/types";
import { useRouter } from "expo-router";
import React, { useCallback, useEffect, useState } from "react";
import { FlatList, RefreshControl, SafeAreaView, View } from "react-native";

export default function DashboardScreen() {
  const router = useRouter();
  const { coords, refresh: refreshLocation } = useLocation();
  const [refreshing, setRefreshing] = useState(false);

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

  // Pull-to-refresh handler
  const onRefresh = useCallback(async () => {
    setRefreshing(true);
    await refreshLocation();
    // Simulate a brief delay for UX
    setTimeout(() => setRefreshing(false), 500);
  }, [refreshLocation]);

  const handleLeadPress = useCallback(
    (lead: Lead) => {
      router.push(`/lead/${lead.id}`);
    },
    [router]
  );

  const renderLead = useCallback(
    ({ item }: { item: Lead & { distance: number | null } }) => (
      <View className="px-4 mb-3">
        <LeadCard
          lead={item}
          distance={item.distance}
          isBestMatch={bestMatch?.id === item.id}
          onPress={() => handleLeadPress(item)}
        />
      </View>
    ),
    [bestMatch?.id, handleLeadPress]
  );

  return (
    <SafeAreaView className="flex-1 bg-background">
      <FlatList
        data={leads}
        keyExtractor={(item) => item.id}
        renderItem={renderLead}
        extraData={{ sortBy, sortOrder, filterEnabled }}
        refreshControl={
          <RefreshControl
            refreshing={refreshing}
            onRefresh={onRefresh}
            tintColor="hsl(199, 65%, 50%)"
            colors={["hsl(199, 65%, 50%)"]}
          />
        }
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
