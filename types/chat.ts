/**
 * Chat component prop types
 * @module types/chat
 */

import type { ChatMessage, Lead } from "./index";

/** Props for MessageBubble component */
export interface MessageBubbleProps {
  /** Chat message to display */
  message: ChatMessage;
  /** Optional callback when a lead card is pressed */
  onLeadPress?: (lead: Lead) => void;
}

/** Props for ChatInput component */
export interface ChatInputProps {
  /** Current input value */
  value: string;
  /** Callback when text changes */
  onChangeText: (text: string) => void;
  /** Callback when send button is pressed */
  onSend: () => void;
  /** Whether a message is being sent (default: false) */
  isLoading?: boolean;
  /** Placeholder text (default: "Input operational query...") */
  placeholder?: string;
}
