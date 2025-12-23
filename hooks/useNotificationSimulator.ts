/**
 * Notification simulator hook
 * Simulates receiving push notifications at random intervals
 */

import { MOCK_LEADS } from "@/lib/mock-data";
import type { Lead, NotificationPayload } from "@/types";
import { useCallback, useEffect, useRef, useState } from "react";

interface UseNotificationSimulatorOptions {
  enabled?: boolean;
  minIntervalMs?: number;
  maxIntervalMs?: number;
}

export function useNotificationSimulator(
  options: UseNotificationSimulatorOptions = {}
) {
  const {
    enabled = true,
    minIntervalMs = 30000, // 30 seconds
    maxIntervalMs = 120000, // 2 minutes
  } = options;

  const [notification, setNotification] = useState<NotificationPayload | null>(
    null
  );
  const [isVisible, setIsVisible] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const getRandomLead = useCallback((): Lead => {
    const newLeads = MOCK_LEADS.filter((l) => l.status === "new");
    const randomIndex = Math.floor(Math.random() * newLeads.length);
    return newLeads[randomIndex] || MOCK_LEADS[0];
  }, []);

  const triggerNotification = useCallback(() => {
    const lead = getRandomLead();
    const payload: NotificationPayload = {
      id: `notif_${Date.now()}`,
      type: "new_lead",
      lead,
      receivedAt: new Date().toISOString(),
    };

    setNotification(payload);
    setIsVisible(true);
  }, [getRandomLead]);

  const dismiss = useCallback(() => {
    setIsVisible(false);
  }, []);

  const scheduleNext = useCallback(() => {
    if (!enabled) return;

    const delay =
      Math.random() * (maxIntervalMs - minIntervalMs) + minIntervalMs;

    timeoutRef.current = setTimeout(() => {
      triggerNotification();
      scheduleNext();
    }, delay);
  }, [enabled, minIntervalMs, maxIntervalMs, triggerNotification]);

  useEffect(() => {
    if (enabled) {
      // Initial notification after 10 seconds
      timeoutRef.current = setTimeout(() => {
        triggerNotification();
        scheduleNext();
      }, 10000);
    }

    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current);
      }
    };
  }, [enabled, triggerNotification, scheduleNext]);

  // Manual trigger for testing
  const simulateNow = useCallback(() => {
    triggerNotification();
  }, [triggerNotification]);

  return {
    notification,
    isVisible,
    dismiss,
    simulateNow,
  };
}
