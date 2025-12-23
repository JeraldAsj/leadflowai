/**
 * LeadInfoCard - Glassmorphic card showing lead details
 * @module LeadInfoCard
 */

import { ScoreBadge } from "@/components/ui/badge";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import type { LeadInfoCardProps } from "@/types";
import { MapPin, Phone } from "lucide-react-native";
import * as React from "react";
import { View } from "react-native";

/**
 * A glassmorphic card displaying lead information.
 * Shows name, city, phone, address, and match score.
 * Designed for use on gradient backgrounds.
 *
 * @example
 * <LeadInfoCard
 *   name="John Doe"
 *   city="Bangalore"
 *   phone="+91 98765 43210"
 *   address="123 Main Street"
 *   matchScore={85}
 * />
 */
export const LeadInfoCard = React.memo(function LeadInfoCard({
  name,
  city,
  phone,
  address,
  matchScore,
}: LeadInfoCardProps) {
  return (
    <View className="w-full bg-white/10 rounded-[48px] border border-white/20 p-9 shadow-3xl backdrop-blur-3xl">
      <View className="flex-row items-start justify-between mb-8">
        <View className="flex-1 gap-1">
          <Text className="text-3xl font-black text-white tracking-tighter">
            {name}
          </Text>
          <View className="flex-row items-center gap-1.5">
            <Icon as={MapPin} size={14} className="text-white/60" />
            <Text className="text-white/70 font-black uppercase tracking-widest text-[9px]">
              {city}
            </Text>
          </View>
        </View>
        <ScoreBadge score={matchScore} />
      </View>

      <View className="gap-5">
        <View className="flex-row items-center gap-4 bg-white/5 p-5 rounded-3xl border border-white/10">
          <Icon as={Phone} size={18} className="text-white" />
          <Text className="text-white font-black text-xl tracking-tight">
            {phone}
          </Text>
        </View>
        <View className="flex-row items-center gap-4 bg-white/5 p-5 rounded-3xl border border-white/10">
          <Icon as={MapPin} size={18} className="text-white" />
          <Text
            className="text-white font-bold text-base flex-1"
            numberOfLines={1}
          >
            {address}
          </Text>
        </View>
      </View>
    </View>
  );
});
