/**
 * OcrResultsForm - Form for editing OCR results
 * @module OcrResultsForm
 */

import { Button } from "@/components/ui/button";
import type { OcrResultsFormProps } from "@/types";
import * as React from "react";
import { View } from "react-native";
import { ExtractedField } from "./extracted-field";

/**
 * A form displaying editable OCR results with save/clear actions.
 * Shows extracted name, ID number, and date of birth with confidence.
 *
 * @example
 * <OcrResultsForm
 *   data={ocrData}
 *   onChange={handleFieldChange}
 *   onSave={handleSave}
 *   onClear={handleClear}
 *   isSaving={isSaving}
 * />
 */
export const OcrResultsForm = React.memo(function OcrResultsForm({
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
});
