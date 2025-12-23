/**
 * StatusPill - Small status indicator pill
 * @module StatusPill
 */

import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { StatusPillProps } from "@/types";
import * as React from "react";
import { View } from "react-native";

/**
 * A small pill-shaped badge for displaying status.
 * Supports primary, destructive, and default variants.
 *
 * @example
 * <StatusPill label="CRITICAL" variant="destructive" />
 */
export const StatusPill = React.memo(function StatusPill({
  label,
  variant = "default",
}: StatusPillProps) {
  const variants = {
    primary: "bg-primary/10 border-primary/20 text-primary",
    destructive: "bg-destructive/10 border-destructive/20 text-destructive",
    default: "bg-white/10 border-white/20 text-foreground",
  };

  return (
    <View
      className={cn(
        "px-3 py-1 rounded-lg border",
        variants[variant].split(" ").slice(0, 2).join(" ")
      )}
    >
      <Text
        className={cn(
          "text-[10px] font-black uppercase",
          variants[variant].split(" ").slice(2).join(" ")
        )}
      >
        {label}
      </Text>
    </View>
  );
});
