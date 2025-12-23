/**
 * Root Layout - App entry point
 * Configures navigation, global styles, and notification simulator
 */

import { useNotificationSimulator } from "@/hooks";
import { PortalHost } from "@rn-primitives/portal";
import { Stack, useRootNavigationState, useRouter } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { useEffect } from "react";
import "../global.css";

// Separate component for notification handling (needs navigation context)
function NotificationHandler() {
  const router = useRouter();
  const navigationState = useRootNavigationState();
  const { notification, isVisible, dismiss } = useNotificationSimulator({
    enabled: true,
    minIntervalMs: 60000, // 1 minute
    maxIntervalMs: 180000, // 3 minutes
  });

  // Navigate to notification screen when a new notification arrives
  useEffect(() => {
    // Only navigate if navigation is ready
    if (!navigationState?.key) return;

    if (isVisible && notification?.lead) {
      router.push(`/notification?leadId=${notification.lead.id}`);
      dismiss();
    }
  }, [isVisible, notification, router, dismiss, navigationState?.key]);

  return null;
}

export default function RootLayout() {
  return (
    <>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "hsl(224, 71%, 4%)",
          },
          headerTintColor: "hsl(213, 31%, 91%)",
          headerTitleStyle: {
            fontWeight: "700",
          },
          contentStyle: {
            backgroundColor: "hsl(224, 71%, 4%)",
          },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen
          name="notification"
          options={{
            presentation: "fullScreenModal",
            headerShown: false,
          }}
        />
        <Stack.Screen
          name="lead/[id]"
          options={{
            title: "Lead Details",
          }}
        />
        <Stack.Screen
          name="declined"
          options={{
            title: "Declined Leads",
          }}
        />
      </Stack>
      <NotificationHandler />
      <PortalHost />
    </>
  );
}
