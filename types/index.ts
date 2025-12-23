/**
 * Core type definitions for Lead entity
 * Following single source of truth principle - all lead-related types defined here
 */

export interface Coordinates {
  latitude: number;
  longitude: number;
}

export interface Lead {
  id: string;
  name: string;
  phone: string;
  email: string;
  location: {
    address: string;
    city: string;
    coords: Coordinates;
  };
  matchScore: number; // 0-100
  status: LeadStatus;
  createdAt: string;
}

export type LeadStatus = "new" | "contacted" | "accepted" | "declined";

/**
 * OCR extracted data from ID card
 */
export interface OcrExtractedData {
  name: { value: string; confidence: number };
  idNumber: { value: string; confidence: number };
  dateOfBirth: { value: string; confidence: number };
  rawText: string;
}

/**
 * Chat message types for AI interface
 */
export type MessageRole = "user" | "assistant";

export interface ChatMessage {
  id: string;
  role: MessageRole;
  content: string;
  leads?: Lead[]; // Attached lead cards for assistant responses
  timestamp: string;
}

/**
 * Notification payload for full-screen alerts
 */
export interface NotificationPayload {
  id: string;
  type: "new_lead";
  lead: Lead;
  receivedAt: string;
}

/**
 * User location state
 */
export interface LocationState {
  coords: Coordinates | null;
  lastUpdated: string | null;
  isLoading: boolean;
  error: string | null;
}

// Component prop types
export * from "./chat";
export * from "./common";
export * from "./dashboard";
export * from "./leads";
export * from "./notification";
export * from "./ocr";
