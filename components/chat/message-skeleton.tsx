/**
 * MessageSkeleton - Loading placeholder for chat messages
 * @module MessageSkeleton
 */

import { Skeleton, SkeletonText } from "@/components/ui/skeleton";
import * as React from "react";
import { View } from "react-native";

/** Props for MessageSkeleton component */
export interface MessageSkeletonProps {
  /** Whether to show as user message (right-aligned) */
  isUser?: boolean;
}

/**
 * Skeleton loader for chat message bubbles.
 *
 * @example
 * <MessageSkeleton isUser={false} />
 */
export const MessageSkeleton = React.memo(function MessageSkeleton({
  isUser = false,
}: MessageSkeletonProps) {
  return (
    <View
      className="max-w-[85%] mb-6"
      style={{ alignSelf: isUser ? "flex-end" : "flex-start" }}
    >
      <View
        className="rounded-[32px] border border-white/10 px-6 py-5"
        style={{
          backgroundColor: isUser ? "rgba(75, 135, 163, 0.3)" : "white",
          borderBottomLeftRadius: isUser ? 32 : 8,
          borderBottomRightRadius: isUser ? 8 : 32,
        }}
      >
        <SkeletonText lines={isUser ? 1 : 3} lineHeight={14} gap={6} />
      </View>
      <View
        className="mt-3 px-3"
        style={{ alignItems: isUser ? "flex-end" : "flex-start" }}
      >
        <Skeleton width={40} height={8} />
      </View>
    </View>
  );
});

/**
 * Chat loading state with multiple message skeletons.
 */
export const ChatSkeleton = React.memo(function ChatSkeleton() {
  return (
    <View className="flex-1 px-6 pt-4">
      <MessageSkeleton isUser={false} />
      <MessageSkeleton isUser={true} />
      <MessageSkeleton isUser={false} />
    </View>
  );
});
