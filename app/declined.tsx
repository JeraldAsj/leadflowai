/**
 * Declined Leads Screen (Task 3)
 * Shows list of leads that were declined
 */

import { EmptyState } from "@/components/dashboard/DashboardComponents";
import { Card } from "@/components/ui/card";
import { Text } from "@/components/ui/text";
import { declinedLeadsStorage } from "@/lib/storage";
import type { Lead } from "@/types";
import { Stack, useRouter } from "expo-router";
import React, { useEffect, useState } from "react";
import { FlatList, Pressable, SafeAreaView, View } from "react-native";

import { Icon } from "@/components/ui/icon";
import { ChevronLeft, MapPin, Trash2 } from "lucide-react-native";

export default function DeclinedLeadsScreen() {
  const router = useRouter();
  const [leads, setLeads] = useState<Lead[]>([]);

  useEffect(() => {
    loadDeclinedLeads();
  }, []);

  const loadDeclinedLeads = async () => {
    const declined = await declinedLeadsStorage.getAll();
    setLeads(declined || []);
  };

  const handleRemove = async (leadId: string) => {
    await declinedLeadsStorage.remove(leadId);
    setLeads((prev) => prev.filter((l) => l.id !== leadId));
  };

  const handleClearAll = async () => {
    await declinedLeadsStorage.clear();
    setLeads([]);
  };

  const renderLead = ({ item }: { item: Lead }) => (
    <Card className="rounded-[48px] border-white/10 bg-white  p-8 mb-6 ">
      <View className="gap-5">
        <View className="flex-row items-center justify-between">
          <View className="flex-1 gap-1">
            <Text className="text-2xl font-black text-foreground tracking-tighter">
              {item.name}
            </Text>
            <View className="flex-row items-center gap-1.5">
              <Icon as={MapPin} size={14} className="text-primary" />
              <Text className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                {item.location.city}
              </Text>
            </View>
          </View>
          <View className="bg-destructive/10 px-3 py-1 rounded-full border border-destructive/20">
            <Text className="text-[10px] font-black text-destructive uppercase tracking-widest">
              Declined
            </Text>
          </View>
        </View>

        {/*     <View className="bg-white/5 p-4 rounded-3xl border border-white/10 flex-row items-center justify-between">
          <View className="flex-row items-center gap-3">
            <View className="bg-white/10 p-2 rounded-xl">
              <Icon as={MapPin} size={14} className="text-muted-foreground" />
            </View>
            <Text
              className="text-xs font-bold text-muted-foreground/80"
              numberOfLines={1}
            >
              {item.location.address}
            </Text>
          </View>
        </View> */}

        <Pressable
          onPress={() => handleRemove(item.id)}
          className="flex-row items-center justify-center gap-2 py-2 border-t border-white/5 mt-2"
        >
          <Icon as={Trash2} size={14} className="text-destructive" />
          <Text className="text-destructive font-black uppercase tracking-widest text-[10px]">
            Remove Record
          </Text>
        </Pressable>
      </View>
    </Card>
  );

  return (
    <>
      <Stack.Screen options={{ headerShown: false }} />
      <SafeAreaView className="flex-1 bg-background px-6">
        <View className="absolute top-12 left-6 z-50">
          <Pressable
            onPress={() => router.back()}
            className="bg-primary p-3 rounded-2xl border border-white/10 backdrop-blur-md shadow-xl"
          >
            <Icon as={ChevronLeft} size={20} className="text-white" />
          </Pressable>
        </View>
        <FlatList
          data={leads}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={() => (
            <View className="px-6 pt-24 mt-4 pb-8">
              <Text className="text-5xl font-black text-foreground tracking-tighter mb-4">
                Archives
              </Text>
              <View className="flex-row items-center justify-between">
                <View className="flex-row items-center gap-3 flex-1">
                  <View className="bg-primary/10 px-4 py-2 rounded-2xl border border-primary/20">
                    <Text className="text-primary font-black text-xl">
                      {leads.length}
                    </Text>
                  </View>
                  <Text className="text-xs font-bold text-muted-foreground leading-tight flex-1">
                    Historical subject data securely stored in local cache.
                  </Text>
                </View>
                {leads.length > 0 && (
                  <Pressable
                    onPress={handleClearAll}
                    className="bg-destructive/10 px-4 py-2 rounded-xl"
                  >
                    <Text className="text-destructive font-black uppercase tracking-widest text-[10px]">
                      Purge
                    </Text>
                  </Pressable>
                )}
              </View>
            </View>
          )}
          renderItem={renderLead}
          contentContainerStyle={{ paddingBottom: 120 }}
          showsVerticalScrollIndicator={false}
          ListEmptyComponent={
            <EmptyState
              icon="📂"
              title="Registry Clear"
              description="Historical data will appear here after decommissioning active leads."
            />
          }
        />
      </SafeAreaView>
    </>
  );
}
