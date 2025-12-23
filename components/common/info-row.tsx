/**
 * InfoRow - Icon + label + value display row
 * @module InfoRow
 */

import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { InfoRowProps } from "@/types";
import * as React from "react";
import { View } from "react-native";

/**
 * Displays a row with an icon, label, and value.
 * Used for showing contact info, details, etc.
 *
 * @example
 * <InfoRow
 *   icon={Phone}
 *   label="Direct Mobile"
 *   value="+91 98765 43210"
 * />
 */
export const InfoRow = React.memo(function InfoRow({
  icon,
  label,
  value,
  valueClassName,
  iconBgClassName = "bg-primary/10 border-primary/20",
}: InfoRowProps) {
  return (
    <View className="flex-row items-center gap-5">
      <View className={cn("p-4 rounded-[20px] border", iconBgClassName)}>
        <Icon as={icon} size={20} className="text-primary" />
      </View>
      <View className="flex-1">
        <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1 opacity-60">
          {label}
        </Text>
        {typeof value === "string" ? (
          <Text
            className={cn("text-xl font-black text-foreground", valueClassName)}
            numberOfLines={1}
          >
            {value}
          </Text>
        ) : (
          value
        )}
      </View>
    </View>
  );
});
