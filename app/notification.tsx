/**
 * Notification Screen - Lead notification display
 * Shows incoming lead with accept/decline options
 */

import {
  ExpiredNotification,
  LeadInfoCard,
  NotificationActions,
  PulsingBell,
} from "@/components/notification";
import { Gradient } from "@/components/ui/gradient";
import { Text } from "@/components/ui/text";
import { useLeads } from "@/hooks";
import { useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import { SafeAreaView, StyleSheet, View } from "react-native";

export default function NotificationScreen() {
  const router = useRouter();
  const { leadId } = useLocalSearchParams<{ leadId: string }>();
  const { getLeadById, declineLead } = useLeads({});

  const lead = getLeadById(leadId || "");

  if (!lead) {
    return <ExpiredNotification onGoBack={() => router.back()} />;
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
            <PulsingBell />

            <Text className="text-5xl font-black text-white text-center tracking-tighter leading-tight">
              Lead
            </Text>
            <Text className="text-5xl font-black text-white text-center tracking-tighter mb-4 leading-tight">
              Detected
            </Text>
            <Text className="text-white/70 text-center font-bold mb-14 uppercase tracking-widest text-[10px]">
              High-propensity match identified
            </Text>

            <LeadInfoCard
              name={lead.name}
              city={lead.location.city}
              phone={lead.phone}
              address={lead.location.address}
              matchScore={lead.matchScore}
            />

            <NotificationActions
              onAccept={handleAccept}
              onDecline={handleDecline}
            />
          </View>
        </SafeAreaView>
      </Gradient>
    </View>
  );
}
