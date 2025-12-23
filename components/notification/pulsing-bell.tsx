/**
 * PulsingBell - Animated bell icon with pulse effect
 * @module PulsingBell
 */

import { Icon } from "@/components/ui/icon";
import { Bell } from "lucide-react-native";
import * as React from "react";
import { View } from "react-native";

/**
 * An animated bell icon with concentric pulsing rings.
 * Used as the hero visual on the notification screen.
 *
 * @example
 * <PulsingBell />
 */
export const PulsingBell = React.memo(function PulsingBell() {
  return (
    <View className="relative mb-12">
      <View className="absolute inset-0 bg-white/10 rounded-full scale-[2.2] animate-pulse" />
      <View className="absolute inset-0 bg-white/5 rounded-full scale-[2.8] animate-pulse" />
      <View className="w-28 h-28 rounded-full bg-white/20 items-center justify-center border-4 border-white/30 shadow-3xl">
        <Icon as={Bell} size={56} className="text-white" />
      </View>
    </View>
  );
});
