/**
 * OCR component prop types
 * @module types/ocr
 */

import type { OcrExtractedData } from "./index";

/** Props for ExtractedField component */
export interface ExtractedFieldProps {
  /** Field label text */
  label: string;
  /** Current field value */
  value: string;
  /** OCR confidence score (0-100) */
  confidence: number;
  /** Callback when text changes */
  onChangeText: (text: string) => void;
  /** Whether the field is editable (default: true) */
  editable?: boolean;
}

/** Props for ImagePickerButtons component */
export interface ImagePickerButtonsProps {
  /** Callback when camera button is pressed */
  onCamera: () => void;
  /** Callback when gallery button is pressed */
  onGallery: () => void;
  /** Whether buttons are disabled (default: false) */
  disabled?: boolean;
}

/** OCR field data structure */
export interface OcrFieldData {
  /** Extracted value */
  value: string;
  /** OCR confidence (0-100) */
  confidence: number;
}

/** Props for OcrResultsForm component */
export interface OcrResultsFormProps {
  /** Extracted OCR data */
  data: {
    name: OcrFieldData;
    idNumber: OcrFieldData;
    dateOfBirth: OcrFieldData;
  };
  /** Callback when a field value changes */
  onChange: (field: "name" | "idNumber" | "dateOfBirth", value: string) => void;
  /** Callback when save button is pressed */
  onSave: () => void;
  /** Optional callback when clear button is pressed */
  onClear?: () => void;
  /** Whether save is in progress (default: false) */
  isSaving?: boolean;
}

/** Props for HistoryCard component */
export interface HistoryCardProps {
  /** OCR extracted data to display */
  item: OcrExtractedData;
  /** Callback when delete is confirmed */
  onDelete: () => void;
}
