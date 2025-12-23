/**
 * Chat components barrel export
 * @module chat
 */

import { Text } from "@/components/ui/text";
import * as React from "react";
import { View } from "react-native";

// Re-export from separate files
export { ChatInput } from "./chat-input";
export { MessageBubble } from "./message-bubble";
export { ChatSkeleton, MessageSkeleton } from "./message-skeleton";

// Types - re-exported from @/types for convenience
export type { ChatInputProps, MessageBubbleProps } from "@/types";

// ============================================================================
// ChatHeader - Header with AI status indicator
// ============================================================================

/**
 * Header component for the chat screen.
 * Shows title and AI status indicator.
 *
 * @example
 * <ChatHeader />
 */
export const ChatHeader = React.memo(function ChatHeader() {
  return (
    <View className="px-6 pt-12 pb-10">
      <Text className="text-5xl font-black text-foreground tracking-tighter mb-4">
        Chat
      </Text>
      <View className="flex-row items-center gap-4">
        <View className="bg-primary/10 px-4 py-2 rounded-2xl border border-primary/20 flex-row items-center gap-2">
          <View className="h-2 w-2 rounded-full bg-primary animate-pulse" />
          <Text className="text-[10px] font-black text-primary uppercase tracking-widest">
            AI Active
          </Text>
        </View>
        <Text className="text-xs font-bold text-muted-foreground leading-tight flex-1">
          Reconciling natural language queries with live lead databases.
        </Text>
      </View>
    </View>
  );
});
