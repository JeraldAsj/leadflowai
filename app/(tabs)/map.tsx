/**
 * Map Screen - Location with Battery Optimization (Task 4)
 * Shows real map with user location and nearest lead markers
 */

import { LeadCard } from "@/components/leads/LeadCard";
import { Button } from "@/components/ui/button";
import { Text } from "@/components/ui/text";
import { useLeads, useLocation } from "@/hooks";
import { formatDistance } from "@/lib/distance";
import * as Location from "expo-location";
import { useRouter } from "expo-router";
import React, { useEffect, useRef, useState } from "react";
import {
  ActivityIndicator,
  Pressable,
  SafeAreaView,
  StyleSheet,
  View,
} from "react-native";
import MapView, { Marker, PROVIDER_GOOGLE } from "react-native-maps";

import { Icon } from "@/components/ui/icon";
import { BlurView } from "expo-blur";
import { Crosshair, LandPlot, MapPin, RefreshCw } from "lucide-react-native";

export default function MapScreen() {
  const router = useRouter();
  const mapRef = useRef<MapView>(null);
  const { coords, lastUpdated, isLoading, error, refresh } = useLocation();
  const { leads, nearestLead } = useLeads({ userLocation: coords });
  const [locationName, setLocationName] = useState<string>("Locating...");

  // Reverse geocode to get location name
  useEffect(() => {
    const fetchLocationName = async () => {
      if (!coords) return;
      try {
        const [address] = await Location.reverseGeocodeAsync({
          latitude: coords.latitude,
          longitude: coords.longitude,
        });
        if (address) {
          const name =
            address.city ||
            address.district ||
            address.subregion ||
            address.region ||
            "Unknown";
          setLocationName(name);
        }
      } catch {
        setLocationName("Unknown Location");
      }
    };
    fetchLocationName();
  }, [coords]);

  // Center map on user location when it updates
  useEffect(() => {
    if (coords && mapRef.current) {
      mapRef.current.animateToRegion(
        {
          latitude: coords.latitude,
          longitude: coords.longitude,
          latitudeDelta: 0.05,
          longitudeDelta: 0.05,
        },
        1000
      );
    }
  }, [coords]);

  if (isLoading && !coords) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center">
        <ActivityIndicator size="large" color="hsl(199, 65%, 50%)" />
        <Text className="text-sm font-black text-muted-foreground mt-8 uppercase tracking-[4px]">
          Locating...
        </Text>
      </SafeAreaView>
    );
  }

  if (error) {
    return (
      <SafeAreaView className="flex-1 bg-background items-center justify-center p-8">
        <View className="bg-destructive/10 p-8 rounded-[48px] mb-8 border border-destructive/20 shadow-2xl">
          <Icon as={MapPin} size={48} className="text-destructive" />
        </View>
        <Text className="text-3xl font-black text-foreground text-center mb-3 tracking-tighter">
          Location Lost
        </Text>
        <Text className="text-muted-foreground text-center mb-10 px-6 font-medium leading-relaxed">
          {error}
        </Text>
        <Button
          variant="premium"
          onPress={refresh}
          className="w-full h-16 rounded-2xl shadow-xl"
        >
          Retry Connection
        </Button>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView className="flex-1 bg-background">
      {/* Map View */}
      <View style={styles.mapContainer}>
        <MapView
          ref={mapRef}
          style={styles.map}
          provider={PROVIDER_GOOGLE}
          showsUserLocation
          showsMyLocationButton={false}
          initialRegion={
            coords
              ? {
                  latitude: coords.latitude,
                  longitude: coords.longitude,
                  latitudeDelta: 0.1,
                  longitudeDelta: 0.1,
                }
              : {
                  latitude: 20.5937,
                  longitude: 78.9629,
                  latitudeDelta: 20,
                  longitudeDelta: 20,
                }
          }
        >
          {/* Lead markers */}
          {leads.map((lead) => (
            <Marker
              key={lead.id}
              coordinate={{
                latitude: lead.location.coords.latitude,
                longitude: lead.location.coords.longitude,
              }}
              title={lead.name}
              description={`${lead.location.city} • Score: ${lead.matchScore}%`}
              pinColor={
                nearestLead?.id === lead.id
                  ? "#22c55e"
                  : lead.matchScore >= 80
                  ? "hsl(199, 65%, 50%)"
                  : "#f59e0b"
              }
              onCalloutPress={() => router.push(`/lead/${lead.id}`)}
            />
          ))}
        </MapView>

        {/* Location info overlay */}
        {coords && (
          <View style={styles.locationOverlay}>
            <BlurView
              intensity={90}
              tint="dark"
              className="px-5 py-3 rounded-full border border-white/20 overflow-hidden shadow-2xl flex-row items-center gap-3"
            >
              <View className="h-2 w-2 rounded-full bg-primary animate-pulse" />
              <View>
                <Text className="text-[10px] font-black text-white uppercase tracking-widest leading-none">
                  Live Perimeter
                </Text>
                <Text className="text-[8px] font-bold text-white/60 uppercase tracking-tighter mt-0.5">
                  {coords.latitude.toFixed(4)}N, {coords.longitude.toFixed(4)}E
                </Text>
              </View>
            </BlurView>
          </View>
        )}

        {/* Center on My Location Button */}
        {coords && (
          <View style={styles.myLocationButton}>
            <Pressable
              onPress={() => {
                mapRef.current?.animateToRegion(
                  {
                    latitude: coords.latitude,
                    longitude: coords.longitude,
                    latitudeDelta: 0.02,
                    longitudeDelta: 0.02,
                  },
                  800
                );
              }}
              className="bg-white p-4 rounded-2xl shadow-2xl border border-white/20"
            >
              <Icon as={Crosshair} size={20} className="text-primary" />
            </Pressable>
          </View>
        )}
      </View>

      {/* Bottom panel */}
      <View className="p-8 pb-28 bg-card/95 rounded-t-[48px] shadow-3xl border-t border-white/10 backdrop-blur-3xl">
        <View className="flex-row items-center justify-between mb-8">
          <View className="flex-row items-center gap-4">
            <View className="bg-primary/10 p-3 rounded-[20px] border border-primary/20">
              <Icon as={LandPlot} size={18} className="text-primary" />
            </View>
            <View>
              <Text className="text-[10px] uppercase font-black text-muted-foreground tracking-widest mb-0.5">
                Current Location
              </Text>
              <Text
                className="text-lg font-black text-foreground tracking-tight"
                numberOfLines={1}
              >
                {locationName}
              </Text>
            </View>
          </View>
          <Pressable
            onPress={refresh}
            className="h-12 w-12 items-center justify-center rounded-2xl bg-white/5 border border-white/10"
          >
            <Icon as={RefreshCw} size={16} className="text-foreground" />
          </Pressable>
        </View>

        {nearestLead && (
          <View className="gap-4">
            <View className="flex-row items-center justify-between px-2">
              <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[3px]">
                Nearest Match
              </Text>
              <View className="bg-primary/10 px-3 py-1 rounded-full border border-primary/20">
                <Text className="text-[8px] font-black text-primary uppercase">
                  {formatDistance(nearestLead.distance || 0)} Away
                </Text>
              </View>
            </View>
            <LeadCard
              lead={nearestLead}
              distance={nearestLead.distance}
              onPress={() => router.push(`/lead/${nearestLead.id}`)}
              compact
            />
          </View>
        )}
        <View className="h-6" />
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  mapContainer: {
    flex: 1,
    position: "relative",
  },
  map: {
    ...StyleSheet.absoluteFillObject,
  },
  locationOverlay: {
    position: "absolute",
    top: 20,
    left: 20,
    right: 20,
    alignItems: "center",
  },
  myLocationButton: {
    position: "absolute",
    bottom: 20,
    right: 20,
  },
});
