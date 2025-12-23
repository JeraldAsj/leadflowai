/**
 * Dashboard components barrel export
 * @module dashboard
 */

// Components
export { DashboardHeader } from "./dashboard-header";
export { EmptyState } from "./empty-state";
export { SortFilterBar } from "./sort-filter-bar";

// Types - re-exported from @/types for convenience
export type {
  DashboardHeaderProps,
  EmptyStateProps,
  SortFilterBarProps,
} from "@/types";
