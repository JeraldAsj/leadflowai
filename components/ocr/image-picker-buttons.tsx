/**
 * ImagePickerButtons - Camera and gallery buttons
 * @module ImagePickerButtons
 */

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import type { ImagePickerButtonsProps } from "@/types";
import { Camera, Image as ImageIcon } from "lucide-react-native";
import * as React from "react";
import { Text, View } from "react-native";

/**
 * Side-by-side buttons for capturing from camera or selecting from gallery.
 * Used as the primary action buttons on the OCR capture screen.
 *
 * @example
 * <ImagePickerButtons
 *   onCamera={() => pickImage(true)}
 *   onGallery={() => pickImage(false)}
 *   disabled={isProcessing}
 * />
 */
export const ImagePickerButtons = React.memo(function ImagePickerButtons({
  onCamera,
  onGallery,
  disabled = false,
}: ImagePickerButtonsProps) {
  return (
    <View className="flex-row gap-3">
      <Button
        variant="outline"
        className="flex-1 h-14 rounded-2xl "
        onPress={onCamera}
        disabled={disabled}
      >
        <View className="flex-row items-center gap-2">
          <Icon as={Camera} size={16} className="text-primary" />
          <Text className="text-[10px] font-black text-foreground uppercase tracking-[2px]">
            Camera
          </Text>
        </View>
      </Button>
      <Button
        variant="outline"
        className="flex-1 h-14 rounded-2xl "
        onPress={onGallery}
        disabled={disabled}
      >
        <View className="flex-row items-center gap-2">
          <Icon as={ImageIcon} size={16} className="text-primary" />
          <Text className="text-[10px] font-black text-foreground uppercase tracking-[2px]">
            Gallery
          </Text>
        </View>
      </Button>
    </View>
  );
});
