/**
 * BackButton - Floating back navigation button
 * @module BackButton
 */

import { Icon } from "@/components/ui/icon";
import type { BackButtonProps } from "@/types";
import { ChevronLeft } from "lucide-react-native";
import * as React from "react";
import { Pressable, View } from "react-native";

/**
 * A floating back button positioned at the top-left of the screen.
 * Used on detail screens that need custom back navigation.
 *
 * @example
 * <BackButton onPress={() => router.back()} />
 */
export const BackButton = React.memo(function BackButton({
  onPress,
}: BackButtonProps) {
  return (
    <View className="absolute top-12 left-6 z-50">
      <Pressable
        onPress={onPress}
        className="bg-primary p-3 rounded-2xl border border-white/10 backdrop-blur-md shadow-xl"
      >
        <Icon as={ChevronLeft} size={20} className="text-white" />
      </Pressable>
    </View>
  );
});
