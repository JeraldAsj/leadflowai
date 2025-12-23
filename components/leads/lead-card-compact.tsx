/**
 * LeadCardCompact - Compact lead card for chat interface
 * @module LeadCardCompact
 */

import type { LeadCardCompactProps } from "@/types";
import * as React from "react";
import { LeadCard } from "./lead-card";

/**
 * Compact version of LeadCard for use in chat interface.
 * Automatically highlights leads with score > 80.
 *
 * @example
 * <LeadCardCompact
 *   lead={lead}
 *   onPress={() => router.push(`/lead/${lead.id}`)}
 * />
 */
export const LeadCardCompact = React.memo(function LeadCardCompact({
  lead,
  onPress,
}: LeadCardCompactProps) {
  return (
    <LeadCard
      lead={lead}
      compact
      isHighlighted={lead.matchScore > 80}
      onPress={onPress}
    />
  );
});
