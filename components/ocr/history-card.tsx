/**
 * HistoryCard - OCR history record display card
 * @module HistoryCard
 */

import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import type { HistoryCardProps } from "@/types";
import { Trash2, User } from "lucide-react-native";
import * as React from "react";
import { Alert, Pressable, Text, View } from "react-native";

/**
 * Displays a saved OCR record with name, ID, DOB, and delete option.
 * Shows a confirmation alert before deletion.
 *
 * @example
 * <HistoryCard
 *   item={historyItem}
 *   onDelete={() => deleteItem(index)}
 * />
 */
export const HistoryCard = React.memo(function HistoryCard({
  item,
  onDelete,
}: HistoryCardProps) {
  const handleDelete = React.useCallback(() => {
    Alert.alert("Destroy Record", "Permanently remove this entry?", [
      { text: "Keep", style: "cancel" },
      {
        text: "Destroy",
        style: "destructive",
        onPress: onDelete,
      },
    ]);
  }, [onDelete]);

  return (
    <Card className="rounded-[44px] border-white/10 bg-white shadow-2xl p-7">
      <View className="gap-6">
        <View className="flex-row items-center gap-4">
          <View className="bg-primary/10 p-4 rounded-[20px] border border-primary/20">
            <Icon as={User} size={20} className="text-primary" />
          </View>
          <View className="flex-1">
            <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest opacity-60 mb-1">
              Subject Identity
            </Text>
            <Text className="text-2xl font-black text-foreground tracking-tighter">
              {item.name.value || "UNKNOWN"}
            </Text>
          </View>
        </View>

        <View className="flex-row gap-4">
          <View className="flex-1 p-4 rounded-3xl border border-white/10">
            <Text className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mb-1 opacity-60">
              Credential ID
            </Text>
            <Text className="text-sm font-bold text-foreground">
              {item.idNumber.value || "---"}
            </Text>
          </View>
          <View className="flex-1 p-4 rounded-3xl border border-white/10">
            <Text className="text-[8px] font-black text-muted-foreground uppercase tracking-widest mb-1 opacity-60">
              DOB Marker
            </Text>
            <Text className="text-sm font-bold text-foreground">
              {item.dateOfBirth.value || "---"}
            </Text>
          </View>
        </View>

        <View className="pt-4 border-t border-white/5 items-center">
          <Pressable
            onPress={handleDelete}
            className="flex-row items-center gap-2"
          >
            <Icon as={Trash2} size={14} className="text-destructive" />
            <Text className="text-destructive font-black uppercase tracking-widest text-[10px]">
              Secure Deletion
            </Text>
          </Pressable>
        </View>
      </View>
    </Card>
  );
});
