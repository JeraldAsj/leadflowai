/**
 * HistoryCardSkeleton - Loading placeholder for OCR history
 * @module HistoryCardSkeleton
 */

import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import * as React from "react";
import { View } from "react-native";

/**
 * Skeleton loader matching HistoryCard layout.
 *
 * @example
 * {isLoading ? <HistoryCardSkeleton /> : <HistoryCard item={item} />}
 */
export const HistoryCardSkeleton = React.memo(function HistoryCardSkeleton() {
  return (
    <Card className="rounded-[44px] border-white/10 bg-white shadow-2xl p-7">
      <View className="gap-6">
        {/* Header */}
        <View className="flex-row items-center gap-4">
          <Skeleton width={52} height={52} borderRadius={20} />
          <View className="flex-1 gap-2">
            <Skeleton width={100} height={10} />
            <Skeleton width={160} height={24} />
          </View>
        </View>

        {/* Details */}
        <View className="flex-row gap-4">
          <View className="flex-1 p-4 rounded-3xl border border-white/10">
            <Skeleton width={60} height={8} />
            <Skeleton width={100} height={14} style={{ marginTop: 8 }} />
          </View>
          <View className="flex-1 p-4 rounded-3xl border border-white/10">
            <Skeleton width={60} height={8} />
            <Skeleton width={80} height={14} style={{ marginTop: 8 }} />
          </View>
        </View>

        {/* Footer */}
        <View className="pt-4 border-t border-white/5 items-center">
          <View className="flex-row items-center gap-2">
            <Skeleton width={14} height={14} borderRadius={7} />
            <Skeleton width={100} height={10} />
          </View>
        </View>
      </View>
    </Card>
  );
});

/**
 * List of skeleton cards for OCR history loading state.
 */
export const HistoryCardSkeletonList = React.memo(
  function HistoryCardSkeletonList({ count = 3 }: { count?: number }) {
    return (
      <View className="gap-6 px-6">
        {Array.from({ length: count }).map((_, i) => (
          <HistoryCardSkeleton key={i} />
        ))}
      </View>
    );
  }
);
