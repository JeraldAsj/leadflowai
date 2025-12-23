/**
 * Message Bubble component for chat
 * Displays user and assistant messages with lead cards
 * @module MessageBubble
 */

import { LeadCardCompact } from "@/components/leads";
import { Gradient } from "@/components/ui/gradient";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { MessageBubbleProps } from "@/types";
import * as React from "react";
import { View } from "react-native";

/**
 * Displays a chat message bubble with optional lead cards.
 * User messages have gradient background, assistant messages are white.
 *
 * @example
 * <MessageBubble
 *   message={chatMessage}
 *   onLeadPress={(lead) => router.push(`/lead/${lead.id}`)}
 * />
 */
export const MessageBubble = React.memo(function MessageBubble({
  message,
  onLeadPress,
}: MessageBubbleProps) {
  const isUser = message.role === "user";

  const bubbleContent = (
    <Text
      className={cn(
        "text-sm font-bold leading-relaxed",
        isUser ? "text-white" : "text-foreground"
      )}
    >
      {message.content}
    </Text>
  );

  return (
    <View
      className={cn("max-w-[85%] mb-6", isUser ? "self-end" : "self-start")}
    >
      <View
        className={cn(
          "rounded-[32px] border border-white/10",
          !isUser && "bg-white px-6 py-5 rounded-bl-lg shadow-xl",
          isUser && "overflow-hidden rounded-br-lg shadow-2xl"
        )}
      >
        {isUser ? (
          <Gradient
            style={{
              paddingHorizontal: 28,
              paddingVertical: 18,
              justifyContent: "center",
            }}
          >
            {bubbleContent}
          </Gradient>
        ) : (
          bubbleContent
        )}
      </View>

      {/* Lead cards attached to assistant messages */}
      {message.leads && message.leads.length > 0 && (
        <View className="mt-5 gap-4">
          {message.leads.map((lead) => (
            <LeadCardCompact
              key={lead.id}
              lead={lead}
              onPress={() => onLeadPress?.(lead)}
            />
          ))}
        </View>
      )}

      <View className={cn("mt-3 px-3", isUser ? "items-end" : "items-start")}>
        <Text className="text-[8px] font-black uppercase tracking-[3px] text-muted-foreground opacity-50">
          {new Date(message.timestamp).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </Text>
      </View>
    </View>
  );
});
