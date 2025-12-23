/**
 * ParameterRow - Inline label + value row for project details
 * @module ParameterRow
 */

import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import type { ParameterRowProps } from "@/types";
import * as React from "react";
import { View } from "react-native";

/**
 * Displays a compact row with icon, label on left and value on right.
 * Used for showing project parameters, settings, etc.
 *
 * @example
 * <ParameterRow
 *   icon={IndianRupee}
 *   label="Budget"
 *   value="₹4.5Cr - ₹6.2Cr"
 * />
 */
export const ParameterRow = React.memo(function ParameterRow({
  icon,
  label,
  value,
}: ParameterRowProps) {
  return (
    <View className="flex-row items-center justify-between">
      <View className="flex-row items-center gap-4">
        <View className="p-3">
          <Icon as={icon} size={16} className="text-primary" />
        </View>
        <Text className="text-sm font-bold text-foreground">{label}</Text>
      </View>
      {typeof value === "string" ? (
        <Text className="text-sm font-black text-foreground">{value}</Text>
      ) : (
        value
      )}
    </View>
  );
});
