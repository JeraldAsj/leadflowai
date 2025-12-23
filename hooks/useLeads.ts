/**
 * Lead management hook - business logic for lead operations
 * Implements single responsibility principle
 */

import { calculateDistance } from "@/lib/distance";
import { MOCK_LEADS } from "@/lib/mock-data";
import { declinedLeadsStorage } from "@/lib/storage";
import type { Coordinates, Lead } from "@/types";
import { useCallback, useMemo, useState } from "react";

export type SortBy = "distance" | "score";
export type SortOrder = "asc" | "desc";

interface UseLeadsOptions {
  userLocation?: Coordinates | null;
  minMatchScore?: number;
  sortBy?: SortBy;
  sortOrder?: SortOrder;
}

interface LeadWithDistance extends Lead {
  distance: number | null;
}

export function useLeads(options: UseLeadsOptions = {}) {
  const {
    userLocation,
    minMatchScore = 0,
    sortBy = "score",
    sortOrder = "desc",
  } = options;

  const [declinedIds, setDeclinedIds] = useState<Set<string>>(new Set());

  // Filter out declined leads
  const activeLeads = useMemo(() => {
    return MOCK_LEADS.filter(
      (lead) => lead.status !== "declined" && !declinedIds.has(lead.id)
    );
  }, [declinedIds]);

  // Add distance to leads
  const leadsWithDistance: LeadWithDistance[] = useMemo(() => {
    return activeLeads.map((lead) => ({
      ...lead,
      distance: userLocation
        ? calculateDistance(userLocation, lead.location.coords)
        : null,
    }));
  }, [activeLeads, userLocation]);

  // Apply filtering
  const filteredLeads = useMemo(() => {
    return leadsWithDistance.filter((lead) => lead.matchScore >= minMatchScore);
  }, [leadsWithDistance, minMatchScore]);

  // Apply sorting
  const sortedLeads = useMemo(() => {
    const sorted = [...filteredLeads];

    sorted.sort((a, b) => {
      let comparison = 0;

      if (sortBy === "score") {
        comparison = a.matchScore - b.matchScore;
      } else if (sortBy === "distance") {
        // Handle null distances (no user location)
        if (a.distance === null && b.distance === null) return 0;
        if (a.distance === null) return 1;
        if (b.distance === null) return -1;
        comparison = a.distance - b.distance;
      }

      return sortOrder === "desc" ? -comparison : comparison;
    });

    return sorted;
  }, [filteredLeads, sortBy, sortOrder]);

  // Get best match (highest score and closest)
  const bestMatch = useMemo(() => {
    if (sortedLeads.length === 0) return null;

    // Weighted score: 70% match score + 30% proximity (inverse distance)
    return sortedLeads.reduce((best, current) => {
      const currentScore =
        current.matchScore * 0.7 +
        (current.distance ? Math.max(0, 100 - current.distance) * 0.3 : 0);
      const bestScore =
        best.matchScore * 0.7 +
        (best.distance ? Math.max(0, 100 - best.distance) * 0.3 : 0);

      return currentScore > bestScore ? current : best;
    });
  }, [sortedLeads]);

  // Get nearest lead
  const nearestLead = useMemo(() => {
    if (!userLocation || leadsWithDistance.length === 0) return null;

    return leadsWithDistance.reduce((nearest, current) => {
      if (current.distance === null) return nearest;
      if (nearest.distance === null) return current;
      return current.distance < nearest.distance ? current : nearest;
    });
  }, [leadsWithDistance, userLocation]);

  // Actions
  const declineLead = useCallback(async (lead: Lead) => {
    setDeclinedIds((prev) => new Set([...prev, lead.id]));
    await declinedLeadsStorage.add(lead);
  }, []);

  const getLeadById = useCallback((id: string): Lead | undefined => {
    return MOCK_LEADS.find((lead) => lead.id === id);
  }, []);

  return {
    leads: sortedLeads,
    bestMatch,
    nearestLead,
    totalCount: MOCK_LEADS.length,
    filteredCount: sortedLeads.length,
    declineLead,
    getLeadById,
  };
}
