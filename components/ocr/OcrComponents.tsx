/**
 * OCR-related components
 * - Editable field with confidence indicator
 * - Image picker buttons
 */

import { ConfidenceBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Input } from "@/components/ui/input";
import { Camera, Image as ImageIcon } from "lucide-react-native";
import * as React from "react";
import { Text, View } from "react-native";

interface ExtractedFieldProps {
  label: string;
  value: string;
  confidence: number;
  onChangeText: (text: string) => void;
  editable?: boolean;
}

export function ExtractedField({
  label,
  value,
  confidence,
  onChangeText,
  editable = true,
}: ExtractedFieldProps) {
  return (
    <Input
      label={label}
      value={value}
      onChangeText={onChangeText}
      editable={editable}
      rightElement={<ConfidenceBadge confidence={confidence} />}
    />
  );
}

interface ImagePickerButtonsProps {
  onCamera: () => void;
  onGallery: () => void;
  disabled?: boolean;
}

export function ImagePickerButtons({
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
}

interface OcrResultsFormProps {
  data: {
    name: { value: string; confidence: number };
    idNumber: { value: string; confidence: number };
    dateOfBirth: { value: string; confidence: number };
  };
  onChange: (field: "name" | "idNumber" | "dateOfBirth", value: string) => void;
  onSave: () => void;
  onClear?: () => void;
  isSaving?: boolean;
}

export function OcrResultsForm({
  data,
  onChange,
  onSave,
  onClear,
  isSaving = false,
}: OcrResultsFormProps) {
  return (
    <View className="gap-4">
      <ExtractedField
        label="Full Name"
        value={data.name.value}
        confidence={data.name.confidence}
        onChangeText={(text) => onChange("name", text)}
      />
      <ExtractedField
        label="ID Number"
        value={data.idNumber.value}
        confidence={data.idNumber.confidence}
        onChangeText={(text) => onChange("idNumber", text)}
      />
      <ExtractedField
        label="Date of Birth"
        value={data.dateOfBirth.value}
        confidence={data.dateOfBirth.confidence}
        onChangeText={(text) => onChange("dateOfBirth", text)}
      />
      <View className="flex-row gap-3">
        {onClear && (
          <Button variant="outline" className="flex-1" onPress={onClear}>
            Clear Data
          </Button>
        )}
        <Button className="flex-1" onPress={onSave} disabled={isSaving}>
          {isSaving ? "Saving..." : "Save Data"}
        </Button>
      </View>
    </View>
  );
}
