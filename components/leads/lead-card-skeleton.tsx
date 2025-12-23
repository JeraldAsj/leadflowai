/**
 * LeadCardSkeleton - Loading placeholder for LeadCard
 * @module LeadCardSkeleton
 */

import { Card } from "@/components/ui/card";
import {
  Skeleton,
  SkeletonCircle,
  SkeletonText,
} from "@/components/ui/skeleton";
import * as React from "react";
import { View } from "react-native";

/** Props for LeadCardSkeleton component */
export interface LeadCardSkeletonProps {
  /** Use compact layout (default: false) */
  compact?: boolean;
}

/**
 * Skeleton loader matching LeadCard layout.
 * Shows animated placeholders while lead data is loading.
 *
 * @example
 * {isLoading ? <LeadCardSkeleton /> : <LeadCard lead={lead} />}
 */
export const LeadCardSkeleton = React.memo(function LeadCardSkeleton({
  compact = false,
}: LeadCardSkeletonProps) {
  return (
    <Card className="rounded-[48px] border-white/10 bg-white shadow-2xl p-7">
      <View className="gap-5">
        {/* Header */}
        <View className="flex-row items-center justify-between">
          <View className="flex-1 gap-2">
            <Skeleton width={180} height={compact ? 24 : 28} />
            <View className="flex-row items-center gap-2">
              <Skeleton width={14} height={14} borderRadius={7} />
              <Skeleton width={80} height={14} />
            </View>
          </View>
          <View className="items-center gap-1">
            <SkeletonCircle size={48} />
            <Skeleton width={40} height={10} />
          </View>
        </View>

        {/* Details (only for non-compact) */}
        {!compact && (
          <View className="gap-4">
            <View className="bg-white/5 rounded-[32px] border border-white/10 p-4 gap-4">
              {/* Address row */}
              <View className="flex-row items-start gap-4">
                <Skeleton width={44} height={44} borderRadius={16} />
                <View className="flex-1 gap-2">
                  <Skeleton width={80} height={10} />
                  <SkeletonText lines={2} lineHeight={14} />
                </View>
              </View>
              {/* Phone row */}
              <View className="flex-row items-start gap-4">
                <Skeleton width={44} height={44} borderRadius={16} />
                <View className="flex-1 gap-2">
                  <Skeleton width={80} height={10} />
                  <Skeleton width={140} height={16} />
                </View>
              </View>
            </View>
            {/* Distance */}
            <View className="flex-row items-center justify-between px-2">
              <View className="flex-row items-center gap-2">
                <Skeleton width={16} height={16} borderRadius={8} />
                <Skeleton width={100} height={10} />
              </View>
              <Skeleton width={60} height={14} />
            </View>
          </View>
        )}
      </View>
    </Card>
  );
});

/**
 * List of skeleton cards for loading state.
 *
 * @example
 * {isLoading ? <LeadCardSkeletonList count={3} /> : leads.map(...)}
 */
export const LeadCardSkeletonList = React.memo(function LeadCardSkeletonList({
  count = 3,
  compact = false,
}: {
  count?: number;
  compact?: boolean;
}) {
  return (
    <View className="gap-6 px-6">
      {Array.from({ length: count }).map((_, i) => (
        <LeadCardSkeleton key={i} compact={compact} />
      ))}
    </View>
  );
});
