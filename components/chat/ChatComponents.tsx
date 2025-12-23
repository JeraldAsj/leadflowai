/**
 * Chat UI components - Message bubbles and input
 * Pure presentational components
 */

import { LeadCardCompact } from "@/components/leads/LeadCard";
import { Gradient } from "@/components/ui/gradient";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { cn } from "@/lib/utils";
import type { ChatMessage, Lead } from "@/types";
import { ArrowUp } from "lucide-react-native";
import * as React from "react";
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  TextInput,
  View,
} from "react-native";

interface MessageBubbleProps {
  message: ChatMessage;
  onLeadPress?: (lead: Lead) => void;
}

export function MessageBubble({ message, onLeadPress }: MessageBubbleProps) {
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
}

interface ChatInputProps {
  value: string;
  onChangeText: (text: string) => void;
  onSend: () => void;
  isLoading?: boolean;
  placeholder?: string;
}

export function ChatInput({
  value,
  onChangeText,
  onSend,
  isLoading = false,
  placeholder = "Input operational query...",
}: ChatInputProps) {
  const [isKeyboardVisible, setKeyboardVisible] = React.useState(false);

  React.useEffect(() => {
    const showSubscription = Keyboard.addListener("keyboardDidShow", () => {
      setKeyboardVisible(true);
    });
    const hideSubscription = Keyboard.addListener("keyboardDidHide", () => {
      setKeyboardVisible(false);
    });

    return () => {
      showSubscription.remove();
      hideSubscription.remove();
    };
  }, []);

  return (
    <View
      className={cn(
        "p-6 border-t border-white/5 bg-background",
        isKeyboardVisible ? "pb-6" : "pb-28"
      )}
    >
      <View className="flex-row items-center gap-3 rounded-[40px] border border-white/10 bg-white/5 p-2 shadow-2xl overflow-hidden">
        <View className="flex-1">
          <TextInput
            value={value}
            onChangeText={onChangeText}
            placeholder={placeholder}
            placeholderTextColor="#71717a"
            multiline
            className="min-h-[48px] max-h-32 text-sm text-foreground font-bold px-2"
            editable={!isLoading}
          />
        </View>

        <Pressable
          onPress={onSend}
          disabled={isLoading || !value.trim()}
          className={cn(
            "h-11 w-11 items-center justify-center rounded-[18px] ",
            isLoading || !value.trim() ? "bg-white/5" : "bg-primary"
          )}
        >
          {isLoading ? (
            <ActivityIndicator color="white" size="small" />
          ) : (
            <Icon
              as={ArrowUp}
              size={20}
              className={cn(
                isLoading || !value.trim()
                  ? "text-muted-foreground"
                  : "text-primary-foreground"
              )}
            />
          )}
        </Pressable>
      </View>
    </View>
  );
}
