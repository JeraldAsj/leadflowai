/**
 * Chat Screen - AI Result Display (Task 2)
 * Container component - handles chat state and mock API calls
 */

import { ChatInput, MessageBubble } from "@/components/chat/ChatComponents";
import { Text } from "@/components/ui/text";
import { MOCK_LEADS } from "@/lib/mock-data";
import type { ChatMessage, Lead } from "@/types";
import { useRouter } from "expo-router";
import React, { useCallback, useRef, useState } from "react";
import {
  FlatList,
  KeyboardAvoidingView,
  SafeAreaView,
  View,
} from "react-native";

// Mock AI API - simulates processing natural language queries
function mockAiQuery(
  query: string
): Promise<{ message: string; leads?: Lead[] }> {
  return new Promise((resolve) => {
    setTimeout(() => {
      const lowerQuery = query.toLowerCase();

      // Parse query for filtering
      let filteredLeads = [...MOCK_LEADS];

      if (lowerQuery.includes("nearby") || lowerQuery.includes("close")) {
        filteredLeads = filteredLeads.slice(0, 5);
      }

      if (lowerQuery.includes("high score") || lowerQuery.includes("best")) {
        filteredLeads = filteredLeads
          .filter((l) => l.matchScore >= 80)
          .sort((a, b) => b.matchScore - a.matchScore);
      }

      if (
        lowerQuery.includes("bangalore") ||
        lowerQuery.includes("bengaluru")
      ) {
        filteredLeads = filteredLeads.filter((l) =>
          l.location.city.toLowerCase().includes("bangalore")
        );
      }

      if (lowerQuery.includes("mumbai")) {
        filteredLeads = filteredLeads.filter((l) =>
          l.location.city.toLowerCase().includes("mumbai")
        );
      }

      const results = filteredLeads.slice(0, 4);

      if (results.length === 0) {
        resolve({
          message:
            "I couldn't find any leads matching your criteria. Try a different search term or location.",
        });
      } else {
        resolve({
          message: `Operational intelligence report: Found ${
            results.length
          } subject${
            results.length > 1 ? "s" : ""
          } matching your query parameters.`,
          leads: results,
        });
      }
    }, 800);
  });
}

const INITIAL_MESSAGE: ChatMessage = {
  id: "welcome",
  role: "assistant",
  content:
    'Greetings Agent. I am your operational assistant. State your parameters:\n\n• "Show me nearby subjects"\n• "Identify high-propensity matches"\n• "Subject directory for Bangalore"',
  timestamp: new Date().toISOString(),
};

export default function ChatScreen() {
  const router = useRouter();
  const [messages, setMessages] = useState<ChatMessage[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const flatListRef = useRef<FlatList>(null);

  const handleSend = useCallback(async () => {
    if (!input.trim() || isLoading) return;

    const userMessage: ChatMessage = {
      id: `user_${Date.now()}`,
      role: "user",
      content: input.trim(),
      timestamp: new Date().toISOString(),
    };

    setMessages((prev) => [...prev, userMessage]);
    setInput("");
    setIsLoading(true);

    try {
      const response = await mockAiQuery(input);

      const assistantMessage: ChatMessage = {
        id: `assistant_${Date.now()}`,
        role: "assistant",
        content: response.message,
        leads: response.leads,
        timestamp: new Date().toISOString(),
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      const errorMessage: ChatMessage = {
        id: `error_${Date.now()}`,
        role: "assistant",
        content: "Operational failure. Unable to reconcile query at this time.",
        timestamp: new Date().toISOString(),
      };
      setMessages((prev) => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  }, [input, isLoading]);

  const handleLeadPress = (lead: Lead) => {
    router.push(`/lead/${lead.id}`);
  };

  return (
    <SafeAreaView className="flex-1 bg-background">
      <KeyboardAvoidingView
        behavior="padding"
        className="flex-1"
        keyboardVerticalOffset={0}
      >
        <FlatList
          ref={flatListRef}
          data={messages}
          keyExtractor={(item) => item.id}
          ListHeaderComponent={() => (
            <View className="px-6 pt-12 pb-10">
              <Text className="text-5xl font-black text-foreground tracking-tighter mb-4">
                Chat
              </Text>
              <View className="flex-row items-center gap-4">
                <View className="bg-primary/10 px-4 py-2 rounded-2xl border border-primary/20 flex-row items-center gap-2">
                  <View className="h-2 w-2 rounded-full bg-primary animate-pulse" />
                  <Text className="text-[10px] font-black text-primary uppercase tracking-widest">
                    AI Active
                  </Text>
                </View>
                <Text className="text-xs font-bold text-muted-foreground leading-tight flex-1">
                  Reconciling natural language queries with live lead databases.
                </Text>
              </View>
            </View>
          )}
          renderItem={({ item }) => (
            <View className="px-6">
              <MessageBubble message={item} onLeadPress={handleLeadPress} />
            </View>
          )}
          contentContainerStyle={{ flexGrow: 1, paddingBottom: 120 }}
          onContentSizeChange={() =>
            flatListRef.current?.scrollToEnd({ animated: true })
          }
        />

        <ChatInput
          value={input}
          onChangeText={setInput}
          onSend={handleSend}
          isLoading={isLoading}
          placeholder="Input operational query..."
        />
      </KeyboardAvoidingView>
    </SafeAreaView>
  );
}
