/**
 * Notification component prop types
 * @module types/notification
 */

/** Props for ExpiredNotification component */
export interface ExpiredNotificationProps {
  /** Callback when "Go Back" button is pressed */
  onGoBack: () => void;
}

/** Props for LeadInfoCard component */
export interface LeadInfoCardProps {
  /** Lead's full name */
  name: string;
  /** Lead's city location */
  city: string;
  /** Lead's phone number */
  phone: string;
  /** Lead's full address */
  address: string;
  /** Match score percentage (0-100) */
  matchScore: number;
}

/** Props for NotificationActions component */
export interface NotificationActionsProps {
  /** Callback when Accept button is pressed */
  onAccept: () => void;
  /** Callback when Decline button is pressed */
  onDecline: () => void;
}
