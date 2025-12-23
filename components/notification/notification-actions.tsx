/**
 * NotificationActions - Accept/Decline action buttons
 * @module NotificationActions
 */

import { Button } from "@/components/ui/button";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import type { NotificationActionsProps } from "@/types";
import { Check } from "lucide-react-native";
import * as React from "react";
import { Pressable, View } from "react-native";

/**
 * Action buttons for accepting or declining a lead notification.
 * Features a prominent Accept button and subtle Reject option.
 *
 * @example
 * <NotificationActions
 *   onAccept={handleAccept}
 *   onDecline={handleDecline}
 * />
 */
export const NotificationActions = React.memo(function NotificationActions({
  onAccept,
  onDecline,
}: NotificationActionsProps) {
  return (
    <View className="w-full gap-5 mt-14">
      <Button
        onPress={onAccept}
        className="h-20 rounded-[32px] bg-white shadow-2xl"
        textClassName="text-primary text-xl font-black uppercase tracking-tight"
      >
        <Icon as={Check} size={24} className="text-primary" />
        <Text className="text-primary text-base font-black uppercase tracking-tight">
          Accept
        </Text>
      </Button>
      <Pressable
        onPress={onDecline}
        className="items-center py-4 bg-white/5 rounded-2xl border border-white/5"
      >
        <Text className="text-white/60 text-[10px] font-black uppercase tracking-[3px]">
          Reject
        </Text>
      </Pressable>
    </View>
  );
});
