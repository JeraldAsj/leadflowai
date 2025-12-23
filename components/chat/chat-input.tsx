/**
 * Chat Input component
 * Floating input with send button for chat screen
 * @module ChatInput
 */

import { Icon } from "@/components/ui/icon";
import { cn } from "@/lib/utils";
import type { ChatInputProps } from "@/types";
import { ArrowUp } from "lucide-react-native";
import * as React from "react";
import {
  ActivityIndicator,
  Keyboard,
  Pressable,
  TextInput,
  View,
} from "react-native";

/**
 * A floating chat input with send button.
 * Shows loading indicator when sending.
 * Adjusts padding based on keyboard visibility.
 *
 * @example
 * <ChatInput
 *   value={input}
 *   onChangeText={setInput}
 *   onSend={handleSend}
 *   isLoading={isSending}
 * />
 */
export const ChatInput = React.memo(function ChatInput({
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
});
