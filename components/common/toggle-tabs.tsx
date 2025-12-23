/**
 * ToggleTabs - Two-option toggle tabs
 * @module ToggleTabs
 */

import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { ToggleTabsProps } from "@/types";
import * as React from "react";
import { TouchableOpacity, View } from "react-native";

/**
 * A segmented control for switching between two views.
 * Used on screens with multiple modes (e.g., Capture/Archives in OCR).
 *
 * @example
 * <ToggleTabs
 *   options={[
 *     { key: "capture", label: "Capture", icon: Scan },
 *     { key: "archives", label: "Archives", icon: History },
 *   ]}
 *   activeKey={activeTab}
 *   onChange={setActiveTab}
 * />
 */
export const ToggleTabs = React.memo(function ToggleTabs({
  options,
  activeKey,
  onChange,
}: ToggleTabsProps) {
  return (
    <View className="px-6 pb-6">
      <View className="flex-row bg-white/5 p-1 rounded-[24px] border border-white/10">
        {options.map((option) => {
          const isActive = activeKey === option.key;
          return (
            <TouchableOpacity
              key={option.key}
              onPress={() => onChange(option.key)}
              style={{
                flex: 1,
                flexDirection: "row",
                alignItems: "center",
                justifyContent: "center",
                paddingVertical: 12,
                borderRadius: 20,
                gap: 8,
                backgroundColor: isActive
                  ? "hsl(199, 65%, 50%)"
                  : "transparent",
              }}
            >
              <Icon
                as={option.icon}
                size={16}
                className={
                  isActive ? "text-primary-foreground" : "text-muted-foreground"
                }
              />
              <Text
                className={cn(
                  "text-[10px] font-black uppercase tracking-[2px]",
                  isActive ? "text-primary-foreground" : "text-muted-foreground"
                )}
              >
                {option.label}
              </Text>
            </TouchableOpacity>
          );
        })}
      </View>
    </View>
  );
});
