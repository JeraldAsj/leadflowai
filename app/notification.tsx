import { ScoreBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Gradient } from "@/components/ui/gradient";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { useLeads } from "@/hooks";
import { useLocalSearchParams, useRouter } from "expo-router";
import { Bell, Check, MapPin, Phone } from "lucide-react-native";
import React from "react";
import { Pressable, SafeAreaView, StyleSheet, View } from "react-native";

export default function NotificationScreen() {
  const router = useRouter();
  const { leadId } = useLocalSearchParams<{ leadId: string }>();
  const { getLeadById, declineLead } = useLeads({});

  const lead = getLeadById(leadId || "");

  if (!lead) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <Text className="text-muted-foreground">Notification expired</Text>
        <Button variant="ghost" onPress={() => router.back()} className="mt-4">
          Go Back
        </Button>
      </SafeAreaView>
    );
  }

  const handleAccept = () => {
    router.replace(`/lead/${lead.id}`);
  };

  const handleDecline = async () => {
    await declineLead(lead);
    router.replace("/declined");
  };

  return (
    <View className="flex-1">
      <Gradient style={{ ...StyleSheet.absoluteFillObject }}>
        <SafeAreaView className="flex-1">
          <View className="flex-1 items-center justify-center p-8">
            {/* Pulsing Bell effect */}
            <View className="relative mb-12">
              <View className="absolute inset-0 bg-white/10 rounded-full scale-[2.2] animate-pulse" />
              <View className="absolute inset-0 bg-white/5 rounded-full scale-[2.8] animate-pulse" />
              <View className="w-28 h-28 rounded-full bg-white/20 items-center justify-center border-4 border-white/30 shadow-3xl">
                <Icon as={Bell} size={56} className="text-white" />
              </View>
            </View>

            <Text className="text-5xl font-black text-white text-center tracking-tighter  leading-tight">
              Lead
            </Text>
            <Text className="text-5xl font-black text-white text-center tracking-tighter mb-4 leading-tight">
              Detected
            </Text>
            <Text className="text-white/70 text-center font-bold mb-14 uppercase tracking-widest text-[10px]">
              High-propensity match identified
            </Text>

            {/* Glassmorphic Lead card */}
            <View className="w-full bg-white/10 rounded-[48px] border border-white/20 p-9 shadow-3xl backdrop-blur-3xl">
              <View className="flex-row items-start justify-between mb-8">
                <View className="flex-1 gap-1">
                  <Text className="text-3xl font-black text-white tracking-tighter">
                    {lead.name}
                  </Text>
                  <View className="flex-row items-center gap-1.5">
                    <Icon as={MapPin} size={14} className="text-white/60" />
                    <Text className="text-white/70 font-black uppercase tracking-widest text-[9px]">
                      {lead.location.city}
                    </Text>
                  </View>
                </View>
                <ScoreBadge score={lead.matchScore} />
              </View>

              <View className="gap-5">
                <View className="flex-row items-center gap-4 bg-white/5 p-5 rounded-3xl border border-white/10">
                  <Icon as={Phone} size={18} className="text-white" />
                  <Text className="text-white font-black text-xl tracking-tight">
                    {lead.phone}
                  </Text>
                </View>
                <View className="flex-row items-center gap-4 bg-white/5 p-5 rounded-3xl border border-white/10">
                  <Icon as={MapPin} size={18} className="text-white" />
                  <Text
                    className="text-white font-bold text-base flex-1"
                    numberOfLines={1}
                  >
                    {lead.location.address}
                  </Text>
                </View>
              </View>
            </View>

            {/* Action buttons */}
            <View className="w-full gap-5 mt-14">
              <Button
                onPress={handleAccept}
                className="h-20 rounded-[32px] bg-white shadow-2xl"
                textClassName="text-primary text-xl font-black uppercase tracking-tight"
              >
                <Icon as={Check} size={24} className="text-primary" />
                <Text className="text-primary text-base font-black uppercase tracking-tight">
                  Accept
                </Text>
              </Button>
              <Pressable
                onPress={handleDecline}
                className="items-center py-4 bg-white/5 rounded-2xl border border-white/5"
              >
                <Text className="text-white/60 text-[10px] font-black uppercase tracking-[3px]">
                  Reject
                </Text>
              </Pressable>
            </View>
          </View>
        </SafeAreaView>
      </Gradient>
    </View>
  );
}
