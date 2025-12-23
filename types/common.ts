/**
 * Common component prop types
 * @module types/common
 */

import type { LucideIcon } from "lucide-react-native";

/** Props for ScreenHeader component */
export interface ScreenHeaderProps {
  /** Main title text displayed prominently */
  title: string;
  /** Optional numeric or string value shown in stat badge */
  statValue?: number | string;
  /** Optional label shown next to stat value (e.g., "Archived") */
  statLabel?: string;
  /** Optional description text below the title */
  description?: string;
}

/** Props for SectionCard component */
export interface SectionCardProps {
  /** Section title displayed above the card */
  title: string;
  /** Card content */
  children: React.ReactNode;
  /** Optional additional className for the card */
  className?: string;
}

/** Props for BackButton component */
export interface BackButtonProps {
  /** Callback when button is pressed */
  onPress: () => void;
}

/** Props for InfoRow component */
export interface InfoRowProps {
  /** Lucide icon to display */
  icon: LucideIcon;
  /** Label text shown above the value */
  label: string;
  /** Value to display - can be string or custom ReactNode */
  value: string | React.ReactNode;
  /** Optional className for the value text */
  valueClassName?: string;
  /** Optional className for the icon background */
  iconBgClassName?: string;
}

/** Tab option for ToggleTabs */
export interface ToggleTabOption {
  /** Unique key for the tab */
  key: string;
  /** Display label */
  label: string;
  /** Lucide icon for the tab */
  icon: LucideIcon;
}

/** Props for ToggleTabs component */
export interface ToggleTabsProps {
  /** Array of tab options */
  options: ToggleTabOption[];
  /** Currently active tab key */
  activeKey: string;
  /** Callback when tab is changed */
  onChange: (key: string) => void;
}

/** Props for LoadingState component */
export interface LoadingStateProps {
  /** Loading message to display (default: "Loading...") */
  message?: string;
}

/** Props for ErrorState component */
export interface ErrorStateProps {
  /** Lucide icon to display */
  icon: LucideIcon;
  /** Error title text */
  title: string;
  /** Error description message */
  message: string;
  /** Optional retry callback */
  onRetry?: () => void;
  /** Optional retry button label (default: "Retry") */
  retryLabel?: string;
}

/** Props for ActionFooter component */
export interface ActionFooterProps {
  /** Footer content (usually buttons) */
  children: React.ReactNode;
}

/** Props for ParameterRow component */
export interface ParameterRowProps {
  /** Lucide icon to display */
  icon: LucideIcon;
  /** Parameter label */
  label: string;
  /** Parameter value - can be string or custom ReactNode */
  value: string | React.ReactNode;
}

/** Props for StatusPill component */
export interface StatusPillProps {
  /** Status label text */
  label: string;
  /** Visual variant (default: "default") */
  variant?: "primary" | "destructive" | "default";
}
