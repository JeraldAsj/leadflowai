/**
 * Leads component prop types
 * @module types/leads
 */

import type { Lead } from "./index";

/** Props for LeadCard component */
export interface LeadCardProps {
  /** Lead data to display */
  lead: Lead;
  /** Distance to lead in meters */
  distance?: number | null;
  /** Whether this is the best match */
  isBestMatch?: boolean;
  /** Whether to highlight the card */
  isHighlighted?: boolean;
  /** Callback when card is pressed */
  onPress?: () => void;
  /** Callback when accept is pressed */
  onAccept?: () => void;
  /** Callback when decline is pressed */
  onDecline?: () => void;
  /** Whether to show action buttons */
  showActions?: boolean;
  /** Whether to use compact layout */
  compact?: boolean;
}

/** Props for LeadCardCompact component */
export interface LeadCardCompactProps {
  /** Lead data to display */
  lead: Lead;
  /** Callback when card is pressed */
  onPress?: () => void;
}
