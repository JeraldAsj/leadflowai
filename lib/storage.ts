/**
 * Storage service - abstraction layer over AsyncStorage
 * Follows repository pattern for data persistence
 */

import type { Lead, OcrExtractedData } from "@/types";
import AsyncStorage from "@react-native-async-storage/async-storage";

const STORAGE_KEYS = {
  DECLINED_LEADS: "@leadflowai/declined_leads",
  OCR_HISTORY: "@leadflowai/ocr_history",
  LAST_LOCATION: "@leadflowai/last_location",
  CHAT_HISTORY: "@leadflowai/chat_history",
} as const;

/**
 * Generic storage operations
 */
async function getItem<T>(key: string): Promise<T | null> {
  try {
    const value = await AsyncStorage.getItem(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    console.error(`Storage getItem error for ${key}:`, error);
    return null;
  }
}

async function setItem<T>(key: string, value: T): Promise<void> {
  try {
    await AsyncStorage.setItem(key, JSON.stringify(value));
  } catch (error) {
    console.error(`Storage setItem error for ${key}:`, error);
  }
}

/**
 * Declined leads repository
 */
export const declinedLeadsStorage = {
  getAll: () => getItem<Lead[]>(STORAGE_KEYS.DECLINED_LEADS),

  add: async (lead: Lead): Promise<void> => {
    const current = (await declinedLeadsStorage.getAll()) || [];
    const updated = [...current, { ...lead, status: "declined" as const }];
    await setItem(STORAGE_KEYS.DECLINED_LEADS, updated);
  },

  remove: async (leadId: string): Promise<void> => {
    const current = (await declinedLeadsStorage.getAll()) || [];
    const updated = current.filter((l) => l.id !== leadId);
    await setItem(STORAGE_KEYS.DECLINED_LEADS, updated);
  },

  clear: () => AsyncStorage.removeItem(STORAGE_KEYS.DECLINED_LEADS),
};

/**
 * OCR history repository
 */
export const ocrHistoryStorage = {
  getAll: () => getItem<OcrExtractedData[]>(STORAGE_KEYS.OCR_HISTORY),

  add: async (data: OcrExtractedData): Promise<void> => {
    const current = (await ocrHistoryStorage.getAll()) || [];
    await setItem(STORAGE_KEYS.OCR_HISTORY, [...current, data]);
  },

  removeByIndex: async (index: number): Promise<void> => {
    const current = (await ocrHistoryStorage.getAll()) || [];
    const updated = current.filter((_, i) => i !== index);
    await setItem(STORAGE_KEYS.OCR_HISTORY, updated);
  },

  clear: () => AsyncStorage.removeItem(STORAGE_KEYS.OCR_HISTORY),
};

/**
 * Location cache
 */
export const locationStorage = {
  get: () =>
    getItem<{ latitude: number; longitude: number; timestamp: string }>(
      STORAGE_KEYS.LAST_LOCATION
    ),

  set: (coords: { latitude: number; longitude: number }) =>
    setItem(STORAGE_KEYS.LAST_LOCATION, {
      ...coords,
      timestamp: new Date().toISOString(),
    }),
};
