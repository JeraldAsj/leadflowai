/**
 * Tab navigation layout
 * Bottom tabs: Dashboard, Chat, OCR, Map
 * Uses Lucide icons with Icon wrapper component
 */

import { Icon } from "@/components/ui/icon";
import { Tabs } from "expo-router";
import {
  Camera,
  LayoutDashboard,
  MapPin,
  MessageSquare,
} from "lucide-react-native";
import { Platform, StyleSheet, View } from "react-native";

export default function TabLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        headerStyle: {
          backgroundColor: "hsl(224, 71%, 4%)",
          borderBottomWidth: 0,
          elevation: 0,
          shadowOpacity: 0,
        },
        headerTintColor: "hsl(213, 31%, 91%)",
        headerTitleStyle: {
          fontWeight: "800",
          fontSize: 22,
        },
        tabBarBackground: () => (
          <View
            style={{
              ...StyleSheet.absoluteFillObject,
              backgroundColor: "white",
              borderRadius: 32,
            }}
          />
        ),
        tabBarStyle: {
          backgroundColor: "white",
          position: "absolute",
          bottom: Platform.OS === "ios" ? 30 : 20,
          left: 24,
          right: 24,
          height: 76,
          borderRadius: 32,
          borderTopWidth: 0,
          borderWidth: 0,
          paddingBottom: 0,
          elevation: 20,
          shadowColor: "#000",
          shadowOffset: { width: 0, height: 12 },
          shadowOpacity: 0.15,
          shadowRadius: 24,
        },
        tabBarItemStyle: {
          height: 70,
          justifyContent: "center",
          alignItems: "center",
          paddingTop: 8,
        },
        tabBarLabelStyle: {
          fontSize: 10,
          fontWeight: "800",
          marginTop: 2,
          marginBottom: 6,
        },
        tabBarActiveTintColor: "hsl(199, 65%, 50%)",
        tabBarInactiveTintColor: "#000000",
        tabBarShowLabel: true,
        tabBarHideOnKeyboard: true,
      }}
    >
      <Tabs.Screen
        name="index"
        options={{
          headerShown: false,
          title: "Dashboard",
          tabBarIcon: ({ color, focused }) => (
            <Icon as={LayoutDashboard} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="chat"
        options={{
          title: "AI Search",
          tabBarIcon: ({ color, focused }) => (
            <Icon as={MessageSquare} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="ocr"
        options={{
          title: "OCR Scan",
          tabBarIcon: ({ color, focused }) => (
            <Icon as={Camera} size={24} color={color} />
          ),
        }}
      />
      <Tabs.Screen
        name="map"
        options={{
          title: "Map",
          tabBarIcon: ({ color, focused }) => (
            <Icon as={MapPin} size={24} color={color} />
          ),
        }}
      />
    </Tabs>
  );
}
