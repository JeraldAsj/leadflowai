/**
 * Dashboard component prop types
 * @module types/dashboard
 */

import type { SortBy, SortOrder } from "@/hooks/useLeads";

/** Props for SortFilterBar component */
export interface SortFilterBarProps {
  /** Current sort field */
  sortBy: SortBy;
  /** Current sort order */
  sortOrder: SortOrder;
  /** Callback when sort field changes */
  onSortByChange: (sortBy: SortBy) => void;
  /** Callback when sort order changes */
  onSortOrderChange: (order: SortOrder) => void;
  /** Whether filter is enabled */
  filterEnabled: boolean;
  /** Callback when filter toggle changes */
  onFilterChange: (enabled: boolean) => void;
  /** Filter threshold percentage (default: 70) */
  filterThreshold?: number;
}

/** Props for DashboardHeader component */
export interface DashboardHeaderProps {
  /** Total number of leads */
  totalCount: number;
  /** Number of filtered/qualified leads */
  filteredCount: number;
}

/** Props for EmptyState component */
export interface EmptyStateProps {
  /** Icon to display (emoji or ReactNode) */
  icon?: React.ReactNode;
  /** Title text */
  title: string;
  /** Description text */
  description: string;
}
