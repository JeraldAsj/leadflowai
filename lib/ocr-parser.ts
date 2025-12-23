/**
 * OCR Parser - Extracts structured data from raw OCR text
 * Parses ID card text to extract Name, ID Number, and Date of Birth
 */

import type { OcrExtractedData } from "@/types";

/**
 * Common Indian ID patterns
 */
const PATTERNS = {
  // Aadhaar: 12 digits with spaces (XXXX XXXX XXXX)
  aadhaar: /\b(\d{4}\s?\d{4}\s?\d{4})\b/,

  // PAN: 5 letters + 4 digits + 1 letter (ABCDE1234F)
  pan: /\b([A-Z]{5}[0-9]{4}[A-Z])\b/i,

  // Voter ID: 3 letters + 7 digits (ABC1234567)
  voterId: /\b([A-Z]{3}[0-9]{7})\b/i,

  // Date formats: DD/MM/YYYY, DD-MM-YYYY, DD.MM.YYYY
  date: /\b(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})\b/,

  // DOB keywords
  dobKeywords:
    /(?:DOB|D\.O\.B|DATE\s*OF\s*BIRTH|BIRTH\s*DATE|जन्म\s*तिथि)[:\s]*(\d{1,2}[\/\-\.]\d{1,2}[\/\-\.]\d{2,4})/i,

  // Name patterns (after common prefixes)
  namePrefix: /(?:NAME|नाम)[:\s]*([A-Z][A-Z\s\.]+)/i,
};

/**
 * Calculate confidence based on pattern match strength
 */
function calculateConfidence(value: string, pattern: RegExp): number {
  if (!value) return 0;

  const match = value.match(pattern);
  if (!match) return 0.3; // Low confidence if no pattern match

  // Higher confidence for exact matches
  if (match[0] === value.trim()) return 0.95;

  return 0.75;
}

/**
 * Extract name from OCR text
 */
function extractName(text: string): { value: string; confidence: number } {
  // Try to find name after "NAME:" prefix
  const nameMatch = text.match(PATTERNS.namePrefix);
  if (nameMatch && nameMatch[1]) {
    return {
      value: nameMatch[1].trim(),
      confidence: 0.85,
    };
  }

  // Fallback: Look for capitalized lines that could be names
  const lines = text
    .split("\n")
    .map((l) => l.trim())
    .filter(Boolean);

  for (const line of lines) {
    // Skip lines with numbers or special patterns
    if (/\d/.test(line)) continue;
    if (line.length < 3 || line.length > 50) continue;

    // Check if line is mostly uppercase letters and spaces
    if (/^[A-Z\s\.]+$/.test(line) && line.split(" ").length >= 2) {
      return {
        value: line,
        confidence: 0.6,
      };
    }
  }

  return { value: "", confidence: 0 };
}

/**
 * Extract ID number from OCR text
 */
function extractIdNumber(text: string): { value: string; confidence: number } {
  // Try PAN first (most common)
  const panMatch = text.match(PATTERNS.pan);
  if (panMatch) {
    return {
      value: panMatch[1].toUpperCase(),
      confidence: 0.9,
    };
  }

  // Try Aadhaar
  const aadhaarMatch = text.match(PATTERNS.aadhaar);
  if (aadhaarMatch) {
    return {
      value: aadhaarMatch[1].replace(/\s/g, " "),
      confidence: 0.85,
    };
  }

  // Try Voter ID
  const voterMatch = text.match(PATTERNS.voterId);
  if (voterMatch) {
    return {
      value: voterMatch[1].toUpperCase(),
      confidence: 0.8,
    };
  }

  return { value: "", confidence: 0 };
}

/**
 * Extract date of birth from OCR text
 */
function extractDateOfBirth(text: string): {
  value: string;
  confidence: number;
} {
  // Try DOB with keyword first
  const dobMatch = text.match(PATTERNS.dobKeywords);
  if (dobMatch && dobMatch[1]) {
    return {
      value: dobMatch[1],
      confidence: 0.9,
    };
  }

  // Find any date pattern
  const dateMatch = text.match(PATTERNS.date);
  if (dateMatch) {
    return {
      value: dateMatch[1],
      confidence: 0.6, // Lower confidence without DOB keyword
    };
  }

  return { value: "", confidence: 0 };
}

/**
 * Parse raw OCR text and extract structured data
 */
export function parseOcrText(rawText: string): OcrExtractedData {
  const normalizedText = rawText.toUpperCase();

  return {
    name: extractName(normalizedText),
    idNumber: extractIdNumber(normalizedText),
    dateOfBirth: extractDateOfBirth(rawText), // Keep original case for dates
    rawText,
  };
}
