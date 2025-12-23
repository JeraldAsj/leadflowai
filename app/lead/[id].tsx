/**
 * Lead Details Screen - Dynamic route for lead viewing
 * Used after accepting from notification or clicking from dashboard
 * Refactored to use reusable components
 */

import {
  ActionFooter,
  BackButton,
  ErrorState,
  InfoRow,
  ParameterRow,
  SectionCard,
  StatusPill,
} from "@/components/common";
import { ScoreBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { useLeads } from "@/hooks";
import { Stack, useLocalSearchParams, useRouter } from "expo-router";
import React from "react";
import {
  Linking,
  Pressable,
  SafeAreaView,
  ScrollView,
  View,
} from "react-native";

import {
  Clock,
  Home,
  IndianRupee,
  Layers,
  Mail,
  MapPin,
  Phone,
  PhoneCall,
  Target,
  XCircle,
} from "lucide-react-native";

export default function LeadDetailsScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const { getLeadById, declineLead } = useLeads({});

  const lead = getLeadById(id || "");

  if (!lead) {
    return (
      <ErrorState
        icon={XCircle}
        title="Lead Expired"
        message="This lead record is no longer available in the active directory."
        onRetry={() => router.back()}
        retryLabel="Return to Dashboard"
      />
    );
  }

  const handleDecline = async () => {
    await declineLead(lead);
    router.replace("/declined");
  };

  const handleContact = () => {
    Linking.openURL(`tel:${lead.phone}`);
  };

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView className="flex-1 bg-background">
        <BackButton onPress={() => router.back()} />
        <ScrollView
          className="flex-1 mt-4"
          showsVerticalScrollIndicator={false}
          contentContainerStyle={{ paddingBottom: 160 }}
        >
          {/* Immersive Header Section */}
          <View className="px-6 pt-24 pb-10">
            <View className="flex-row items-center justify-between mb-2">
              <View className="bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                <Text className="text-[10px] font-black text-primary uppercase tracking-widest">
                  {lead.status}
                </Text>
              </View>
              <ScoreBadge score={lead.matchScore} />
            </View>
            <Text className="text-5xl font-black text-foreground tracking-tighter mb-4">
              {lead.name}
            </Text>
            <View className="flex-row items-center gap-1.5">
              <Icon as={MapPin} size={14} className="text-primary" />
              <Text className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                {lead.location.city}
              </Text>
            </View>
          </View>

          <View className="px-6 gap-8">
            {/* Contact Information */}
            <SectionCard title="Secure Contact">
              <View className="gap-8">
                <InfoRow
                  icon={Phone}
                  label="Direct Mobile"
                  value={lead.phone}
                />
                <InfoRow
                  icon={Mail}
                  label="verified email"
                  value={lead.email}
                />
              </View>
            </SectionCard>

            {/* Location Details */}
            <View className="gap-4">
              <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[3px] ml-2">
                Terminal Domicile
              </Text>
              <Card className="rounded-[48px] border-white/10 bg-white shadow-xl p-8">
                <View className="flex-row items-start gap-5">
                  <View className="p-4 rounded-[20px] border border-white/10">
                    <Icon as={MapPin} size={20} className="text-foreground" />
                  </View>
                  <View className="flex-1 gap-2">
                    <Text className="text-lg font-black text-foreground leading-tight">
                      {lead.location.address}
                    </Text>
                    <View className="self-start px-3 py-1.5 rounded-xl border border-white/5 mt-1">
                      <Text className="text-[8px] font-black text-muted-foreground tracking-widest uppercase">
                        COORD: {lead.location.coords.latitude.toFixed(4)},{" "}
                        {lead.location.coords.longitude.toFixed(4)}
                      </Text>
                    </View>
                  </View>
                </View>
              </Card>
            </View>

            {/* Project Parameters */}
            <SectionCard title="Project Parameters">
              <View className="gap-6">
                <ParameterRow
                  icon={Layers}
                  label="Property Type"
                  value="Residental High-Rise"
                />
                <ParameterRow
                  icon={IndianRupee}
                  label="Project Budget"
                  value="₹4.5Cr - ₹6.2Cr"
                />
                <ParameterRow
                  icon={Home}
                  label="Total Area"
                  value="2,450 Sq.Ft"
                />
              </View>
            </SectionCard>

            {/* Operational Timeline */}
            <SectionCard title="Operational Timeline">
              <View className="gap-6">
                <ParameterRow
                  icon={Clock}
                  label="Closing Window"
                  value={<StatusPill label="15-30 Days" variant="primary" />}
                />
                <ParameterRow
                  icon={Target}
                  label="Priority Level"
                  value={<StatusPill label="CRITICAL" variant="destructive" />}
                />
              </View>
            </SectionCard>
          </View>
        </ScrollView>

        {/* Fixed Action Footer */}
        <ActionFooter>
          <Button onPress={handleContact}>
            <Icon
              as={PhoneCall}
              size={20}
              className="text-primary-foreground"
            />
            <Text className="text-primary-foreground font-black uppercase tracking-widest text-[10px]">
              Contact Lead
            </Text>
          </Button>
          <Pressable
            onPress={handleDecline}
            className="items-center py-4 rounded-2xl bg-white/5 "
          >
            <Text className="text-destructive font-black uppercase tracking-widest text-[10px]">
              Dismiss from active directory
            </Text>
          </Pressable>
        </ActionFooter>
      </SafeAreaView>
    </>
  );
}
