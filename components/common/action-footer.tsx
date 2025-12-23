/**
 * ActionFooter - Fixed bottom action bar
 * @module ActionFooter
 */

import type { ActionFooterProps } from "@/types";
import * as React from "react";
import { View } from "react-native";

/**
 * A fixed footer at the bottom of the screen for action buttons.
 * Used on detail screens that need persistent action buttons.
 *
 * @example
 * <ActionFooter>
 *   <Button onPress={handleContact}>Contact Lead</Button>
 * </ActionFooter>
 */
export const ActionFooter = React.memo(function ActionFooter({
  children,
}: ActionFooterProps) {
  return (
    <View className="absolute bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-xl border-t border-white/5">
      <View className="gap-4">{children}</View>
    </View>
  );
});
