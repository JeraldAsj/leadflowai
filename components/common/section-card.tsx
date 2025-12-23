/**
 * SectionCard - Titled card wrapper for content sections
 * @module SectionCard
 */

import { Card } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { SectionCardProps } from "@/types";
import * as React from "react";
import { View } from "react-native";

/**
 * A card component with a title label above it.
 * Used to group related content in detail screens.
 *
 * @example
 * <SectionCard title="Contact Information">
 *   <InfoRow icon={Phone} label="Phone" value="+91 98765 43210" />
 * </SectionCard>
 */
export const SectionCard = React.memo(function SectionCard({
  title,
  children,
  className,
}: SectionCardProps) {
  return (
    <View className="gap-4">
      <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[3px] ml-2">
        {title}
      </Text>
      <Card
        className={cn(
          "rounded-[48px] border-white/10 bg-white shadow-2xl p-8",
          className
        )}
      >
        {children}
      </Card>
    </View>
  );
});
