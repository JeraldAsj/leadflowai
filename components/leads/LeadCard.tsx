/**
 * LeadCard - reusable lead display component
 * Used in: Chat, Dashboard, Notification screens
 * Separation: Pure UI component - no business logic
 */

import { ScoreBadge } from "@/components/ui/badge";
import { CardTitle, PressableCard } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { formatDistance } from "@/lib/distance";
import { cn } from "@/lib/utils";
import type { Lead } from "@/types";
import { MapPin, Phone, TrendingUp } from "lucide-react-native";
import * as React from "react";
import { View } from "react-native";

interface LeadCardProps {
  lead: Lead;
  distance?: number | null;
  isBestMatch?: boolean;
  isHighlighted?: boolean;
  onPress?: () => void;
  onAccept?: () => void;
  onDecline?: () => void;
  showActions?: boolean;
  compact?: boolean;
}

export function LeadCard({
  lead,
  distance,
  isBestMatch = false,
  isHighlighted = false,
  onPress,
  onAccept,
  onDecline,
  showActions = false,
  compact = false,
}: LeadCardProps) {
  const variant = isBestMatch || isHighlighted ? "highlighted" : "default";

  const content = (
    <View className="gap-5">
      {/* Header Section */}
      <View className="flex-row items-center justify-between">
        <View className="flex-1 gap-1">
          <View className="flex-row items-center gap-2 flex-wrap">
            <CardTitle
              className={cn(
                "font-black tracking-tighter text-foreground",
                compact ? "text-xl" : "text-2xl"
              )}
            >
              {lead.name}
            </CardTitle>
            {isBestMatch && (
              <View className="bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                <Text className="text-[9px] font-black text-primary uppercase tracking-widest">
                  Prime Match
                </Text>
              </View>
            )}
          </View>
          <View className="flex-row items-center gap-1.5">
            <Icon as={MapPin} size={14} className="text-primary" />
            <Text className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
              {lead.location.city}
            </Text>
          </View>
        </View>

        <View className="items-center gap-1 min-w-[70px]">
          <ScoreBadge score={lead.matchScore} className=" rounded-[24px]" />
          <Text
            className="text-[9px] font-bold text-muted-foreground uppercase tracking-widest"
            numberOfLines={1}
          >
            Match
          </Text>
        </View>
      </View>

      {!compact && (
        <View className="gap-4">
          <View className="bg-white/5 rounded-[32px]  border border-white/10 gap-2">
            <View className="flex-row items-start gap-4">
              <View className="bg-white/10 p-3 rounded-2xl border border-white/10">
                <Icon as={MapPin} size={18} className="text-primary" />
              </View>
              <View className="flex-1">
                <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1 opacity-60">
                  Lead Domicile
                </Text>
                <Text className="text-base font-bold text-foreground leading-tight">
                  {lead.location.address}
                </Text>
              </View>
            </View>

            <View className="flex-row items-start gap-4">
              <View className="bg-white/10 p-2 rounded-2xl border border-white/10">
                <Icon as={Phone} size={18} className="text-primary" />
              </View>
              <View className="flex-1">
                <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1 opacity-60">
                  Direct Contact
                </Text>
                <Text className="text-base font-bold text-foreground">
                  {lead.phone}
                </Text>
              </View>
            </View>
          </View>

          {distance !== null && distance !== undefined && (
            <View className="flex-row items-center justify-between px-2 ">
              <View className="flex-row items-center gap-2">
                <Icon as={TrendingUp} size={16} className="text-primary" />
                <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-60">
                  Distance Check
                </Text>
              </View>
              <Text className="text-sm font-black text-primary">
                {formatDistance(distance)}
              </Text>
            </View>
          )}
        </View>
      )}
    </View>
  );

  const cardClassName = cn(
    "rounded-[48px] border-white/10 bg-white shadow-2xl p-7",
    variant === "highlighted" ? "border-primary/30" : "border-white/10"
  );

  if (onPress) {
    return (
      <PressableCard
        variant={variant}
        onPress={onPress}
        className={cardClassName}
      >
        {content}
      </PressableCard>
    );
  }

  return <View className={cardClassName}>{content}</View>;
}

/**
 * Compact lead card for chat interface
 */
export function LeadCardCompact({
  lead,
  onPress,
}: {
  lead: Lead;
  onPress?: () => void;
}) {
  return (
    <LeadCard
      lead={lead}
      compact
      isHighlighted={lead.matchScore > 80}
      onPress={onPress}
    />
  );
}
