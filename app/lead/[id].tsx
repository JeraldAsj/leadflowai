/**
 * Lead Details Screen - Dynamic route for lead viewing
 * Used after accepting from notification or clicking from dashboard
 */

import { ScoreBadge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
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

import { Icon } from "@/components/ui/icon";
import {
  ChevronLeft,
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
      <SafeAreaView className="flex-1 bg-background items-center justify-center p-8">
        <View className="bg-muted p-8 rounded-[48px] mb-8 border border-border/10 shadow-2xl">
          <Icon as={XCircle} size={48} className="text-muted-foreground" />
        </View>
        <Text className="text-3xl font-black text-foreground text-center mb-3 tracking-tighter">
          Lead Expired
        </Text>
        <Text className="text-muted-foreground text-center mb-10 px-8 font-medium leading-relaxed">
          This lead record is no longer available in the active directory.
        </Text>
        <Button
          variant="premium"
          className="w-full h-16 rounded-2xl"
          onPress={() => router.back()}
        >
          Return to Dashboard
        </Button>
      </SafeAreaView>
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
        <View className="absolute top-12 left-6 z-50">
          <Pressable
            onPress={() => router.back()}
            className="bg-primary p-3 rounded-2xl border border-white/10 backdrop-blur-md shadow-xl"
          >
            <Icon as={ChevronLeft} size={20} className="text-white" />
          </Pressable>
        </View>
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
            <View className="gap-4">
              <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[3px] ml-2">
                Secure Contact
              </Text>
              <Card className="rounded-[48px] border-white/10 bg-white shadow-2xl p-8">
                <View className="gap-8">
                  <View className="flex-row items-center gap-5">
                    <View className="bg-primary/10 p-4 rounded-[20px] border border-primary/20">
                      <Icon as={Phone} size={20} className="text-primary" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1 opacity-60">
                        Direct Mobile
                      </Text>
                      <Text className="text-xl font-black text-foreground">
                        {lead.phone}
                      </Text>
                    </View>
                  </View>

                  <View className="flex-row items-center gap-5">
                    <View className="bg-primary/10 p-4 rounded-[20px] border border-primary/20">
                      <Icon as={Mail} size={20} className="text-primary" />
                    </View>
                    <View className="flex-1">
                      <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-widest mb-1 opacity-60">
                        verified email
                      </Text>
                      <Text
                        className="text-xl font-black text-foreground"
                        numberOfLines={1}
                      >
                        {lead.email}
                      </Text>
                    </View>
                  </View>
                </View>
              </Card>
            </View>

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
            <View className="gap-4">
              <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[3px] ml-2">
                Project Parameters
              </Text>
              <Card className="rounded-[48px] border-white/10 bg-white shadow-2xl p-8">
                <View className="gap-6">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-4">
                      <View className="p-3 rounded-xl">
                        <Icon as={Layers} size={16} className="text-primary" />
                      </View>
                      <Text className="text-sm font-bold text-foreground">
                        Property Type
                      </Text>
                    </View>
                    <Text className="text-sm font-black text-foreground">
                      Residental High-Rise
                    </Text>
                  </View>

                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-4">
                      <View className="p-3">
                        <Icon
                          as={IndianRupee}
                          size={16}
                          className="text-primary"
                        />
                      </View>
                      <Text className="text-sm font-bold text-foreground">
                        Project Budget
                      </Text>
                    </View>
                    <Text className="text-sm font-black text-foreground">
                      ₹4.5Cr - ₹6.2Cr
                    </Text>
                  </View>

                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-4">
                      <View className="p-3">
                        <Icon as={Home} size={16} className="text-primary" />
                      </View>
                      <Text className="text-sm font-bold text-foreground">
                        Total Area
                      </Text>
                    </View>
                    <Text className="text-sm font-black text-foreground">
                      2,450 Sq.Ft
                    </Text>
                  </View>
                </View>
              </Card>
            </View>

            {/* Operational Timeline */}
            <View className="gap-4">
              <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[3px] ml-2">
                Operational Timeline
              </Text>
              <Card className="rounded-[48px] border-white/10 bg-white shadow-2xl p-8">
                <View className="gap-6">
                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-4">
                      <View className="p-3">
                        <Icon as={Clock} size={16} className="text-primary" />
                      </View>
                      <Text className="text-sm font-bold text-foreground">
                        Closing Window
                      </Text>
                    </View>
                    <View className="bg-primary/10 px-3 py-1 rounded-lg border border-primary/20">
                      <Text className="text-[10px] font-black text-primary uppercase">
                        15-30 Days
                      </Text>
                    </View>
                  </View>

                  <View className="flex-row items-center justify-between">
                    <View className="flex-row items-center gap-4">
                      <View className="p-3">
                        <Icon as={Target} size={16} className="text-primary" />
                      </View>
                      <Text className="text-sm font-bold text-foreground">
                        Priority Level
                      </Text>
                    </View>
                    <View className="bg-destructive/10 px-3 py-1 rounded-lg border border-destructive/20">
                      <Text className="text-[10px] font-black text-destructive uppercase">
                        CRITICAL
                      </Text>
                    </View>
                  </View>
                </View>
              </Card>
            </View>
          </View>
        </ScrollView>

        {/* Fixed Action Footer */}
        <View className="absolute bottom-0 left-0 right-0 p-6 bg-background/80 backdrop-blur-xl border-t border-white/5">
          <View className="gap-4">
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
          </View>
        </View>
      </SafeAreaView>
    </>
  );
}
