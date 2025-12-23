/**
 * Notification components barrel export
 * @module notification
 */

// Components
export { ExpiredNotification } from "./expired-notification";
export { LeadInfoCard } from "./lead-info-card";
export { NotificationActions } from "./notification-actions";
export { PulsingBell } from "./pulsing-bell";

// Types - re-exported from @/types for convenience
export type {
  ExpiredNotificationProps,
  LeadInfoCardProps,
  NotificationActionsProps,
} from "@/types";
