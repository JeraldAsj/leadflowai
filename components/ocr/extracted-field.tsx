/**
 * ExtractedField - Editable field with confidence indicator
 * @module ExtractedField
 */

import { ConfidenceBadge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import type { ExtractedFieldProps } from "@/types";
import * as React from "react";

/**
 * An input field for OCR-extracted data with a confidence badge.
 * Shows how confident the OCR was in extracting this value.
 *
 * @example
 * <ExtractedField
 *   label="Full Name"
 *   value="John Doe"
 *   confidence={95}
 *   onChangeText={(text) => setName(text)}
 * />
 */
export const ExtractedField = React.memo(function ExtractedField({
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
});
