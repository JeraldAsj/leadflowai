/**
 * Location hook with battery-optimized updates
 * Features:
 * - 2-minute interval when active
 * - Reduced frequency when app is idle
 * - Cached last known location
 */

import { locationStorage } from "@/lib/storage";
import type { Coordinates, LocationState } from "@/types";
import * as Location from "expo-location";
import { useCallback, useEffect, useRef, useState } from "react";
import { AppState, AppStateStatus } from "react-native";

const UPDATE_INTERVAL_MS = 2 * 60 * 1000; // 2 minutes
const IDLE_INTERVAL_MS = 5 * 60 * 1000; // 5 minutes when idle

export function useLocation() {
  const [state, setState] = useState<LocationState>({
    coords: null,
    lastUpdated: null,
    isLoading: true,
    error: null,
  });

  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const appStateRef = useRef<AppStateStatus>(AppState.currentState);

  const fetchLocation = useCallback(async () => {
    try {
      const { status } = await Location.requestForegroundPermissionsAsync();

      if (status !== "granted") {
        setState((prev) => ({
          ...prev,
          isLoading: false,
          error: "Location permission denied",
        }));
        return;
      }

      const location = await Location.getCurrentPositionAsync({
        accuracy: Location.Accuracy.Balanced, // Battery optimized
      });

      const coords: Coordinates = {
        latitude: location.coords.latitude,
        longitude: location.coords.longitude,
      };

      const lastUpdated = new Date().toISOString();

      setState({
        coords,
        lastUpdated,
        isLoading: false,
        error: null,
      });

      // Cache to storage
      await locationStorage.set(coords);
    } catch (error) {
      setState((prev) => ({
        ...prev,
        isLoading: false,
        error: error instanceof Error ? error.message : "Location fetch failed",
      }));
    }
  }, []);

  const setupInterval = useCallback(
    (isActive: boolean) => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }

      const interval = isActive ? UPDATE_INTERVAL_MS : IDLE_INTERVAL_MS;
      intervalRef.current = setInterval(fetchLocation, interval);
    },
    [fetchLocation]
  );

  useEffect(() => {
    // Load cached location first
    locationStorage.get().then((cached) => {
      if (cached) {
        setState((prev) => ({
          ...prev,
          coords: { latitude: cached.latitude, longitude: cached.longitude },
          lastUpdated: cached.timestamp,
        }));
      }
    });

    // Initial fetch
    fetchLocation();

    // Setup interval
    setupInterval(true);

    // App state listener for battery optimization
    const subscription = AppState.addEventListener(
      "change",
      (nextAppState: AppStateStatus) => {
        const isActive = nextAppState === "active";
        const wasActive = appStateRef.current === "active";

        if (isActive !== wasActive) {
          setupInterval(isActive);
        }

        appStateRef.current = nextAppState;
      }
    );

    return () => {
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
      }
      subscription.remove();
    };
  }, [fetchLocation, setupInterval]);

  const refresh = useCallback(() => {
    setState((prev) => ({ ...prev, isLoading: true }));
    fetchLocation();
  }, [fetchLocation]);

  return { ...state, refresh };
}
