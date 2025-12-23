/**
 * OCR components barrel export
 * @module ocr
 */

// Components
export { ExtractedField } from "./extracted-field";
export { HistoryCard } from "./history-card";
export {
  HistoryCardSkeleton,
  HistoryCardSkeletonList,
} from "./history-card-skeleton";
export { ImagePickerButtons } from "./image-picker-buttons";
export { OcrResultsForm } from "./ocr-results-form";

// Types - re-exported from @/types for convenience
export type {
  ExtractedFieldProps,
  HistoryCardProps,
  ImagePickerButtonsProps,
  OcrFieldData,
  OcrResultsFormProps,
} from "@/types";
