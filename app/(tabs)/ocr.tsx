/**
 * OCR Screen - ID Card Capture & Validation (Task 1)
 * Uses @react-native-ml-kit/text-recognition for real OCR
 * Refactored to use reusable components
 */

import { ScreenHeader, ToggleTabs } from "@/components/common";
import { EmptyState } from "@/components/dashboard";
import {
  HistoryCard,
  ImagePickerButtons,
  OcrResultsForm,
} from "@/components/ocr";
import { Card } from "@/components/ui/card";
import { Icon } from "@/components/ui/icon";
import { Text } from "@/components/ui/text";
import { parseOcrText } from "@/lib/ocr-parser";
import { ocrHistoryStorage } from "@/lib/storage";
import type { OcrExtractedData } from "@/types";
import TextRecognition from "@react-native-ml-kit/text-recognition";
import * as ImagePicker from "expo-image-picker";
import { ChevronRight, FileSearch, History, Scan } from "lucide-react-native";
import React, { useCallback, useEffect, useState } from "react";
import {
  ActivityIndicator,
  Alert,
  Image,
  Pressable,
  SafeAreaView,
  ScrollView,
  View,
} from "react-native";

export default function OcrScreen() {
  const [imageUri, setImageUri] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [ocrData, setOcrData] = useState<OcrExtractedData | null>(null);
  const [activeTab, setActiveTab] = useState("capture");
  const [history, setHistory] = useState<OcrExtractedData[]>([]);

  // Load history when toggled
  const loadHistory = useCallback(async () => {
    const saved = await ocrHistoryStorage.getAll();
    setHistory(saved || []);
  }, []);

  useEffect(() => {
    if (activeTab === "archives") {
      loadHistory();
    }
  }, [activeTab, loadHistory]);

  const pickImage = async (useCamera: boolean) => {
    try {
      const permission = useCamera
        ? await ImagePicker.requestCameraPermissionsAsync()
        : await ImagePicker.requestMediaLibraryPermissionsAsync();

      if (!permission.granted) {
        Alert.alert(
          "Permission Required",
          `Please grant ${
            useCamera ? "camera" : "gallery"
          } access to scan ID cards.`
        );
        return;
      }

      const result = useCamera
        ? await ImagePicker.launchCameraAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.8,
            allowsEditing: true,
            aspect: [16, 10],
          })
        : await ImagePicker.launchImageLibraryAsync({
            mediaTypes: ImagePicker.MediaTypeOptions.Images,
            quality: 0.8,
            allowsEditing: true,
            aspect: [16, 10],
          });

      if (!result.canceled && result.assets[0]) {
        const uri = result.assets[0].uri;
        setImageUri(uri);
        processImage(uri);
      }
    } catch {
      Alert.alert("Error", "Failed to pick image. Please try again.");
    }
  };

  const processImage = async (uri: string) => {
    setIsProcessing(true);
    setOcrData(null);

    try {
      const result = await TextRecognition.recognize(uri);
      const rawText = result.text;
      const extracted = parseOcrText(rawText);
      setOcrData(extracted);

      if (
        !extracted.name.value &&
        !extracted.idNumber.value &&
        !extracted.dateOfBirth.value
      ) {
        Alert.alert(
          "Low Recognition",
          "Could not extract structural metadata from this capture.",
          [{ text: "OK" }]
        );
      }
    } catch (error) {
      console.error("OCR Error:", error);
      Alert.alert("OCR Error", "Failed to process image capture.");
    } finally {
      setIsProcessing(false);
    }
  };

  const handleFieldChange = (
    field: "name" | "idNumber" | "dateOfBirth",
    value: string
  ) => {
    if (!ocrData) return;
    setOcrData({
      ...ocrData,
      [field]: { ...ocrData[field], value },
    });
  };

  const handleSave = async () => {
    if (!ocrData) return;
    setIsSaving(true);
    try {
      await ocrHistoryStorage.add(ocrData);
      await loadHistory();
      Alert.alert(
        "Archived",
        "Record successfully stored in local directory.",
        [
          {
            text: "OK",
            onPress: () => {
              setImageUri(null);
              setOcrData(null);
            },
          },
        ]
      );
    } catch {
      Alert.alert("Error", "Failed to store record locally.");
    } finally {
      setIsSaving(false);
    }
  };

  const handleClearHistory = async () => {
    Alert.alert(
      "Purge Archives",
      "Are you sure you want to permanently clear all stored records?",
      [
        { text: "Cancel", style: "cancel" },
        {
          text: "Purge All",
          style: "destructive",
          onPress: async () => {
            await ocrHistoryStorage.clear();
            setHistory([]);
          },
        },
      ]
    );
  };

  const handleDeleteHistoryItem = async (index: number) => {
    await ocrHistoryStorage.removeByIndex(index);
    await loadHistory();
  };

  const showHistory = activeTab === "archives";

  return (
    <SafeAreaView className="flex-1 bg-background">
      <ScrollView className="flex-1" showsVerticalScrollIndicator={false}>
        {/* Screen Header */}
        <ScreenHeader
          title="Scanner"
          statValue={history.length}
          statLabel="Archived"
          description={
            showHistory
              ? "Browsing secure local records and extracted metadata."
              : "Awaiting capture for real-time ID verification."
          }
        />

        {/* Tab Toggle */}
        <ToggleTabs
          options={[
            { key: "capture", label: "Capture", icon: Scan },
            { key: "archives", label: "Archives", icon: History },
          ]}
          activeKey={activeTab}
          onChange={setActiveTab}
        />

        <View className="px-6">
          {showHistory ? (
            // History View
            <View className="gap-6">
              {history.length === 0 ? (
                <EmptyState
                  icon={
                    <Icon
                      as={FileSearch}
                      size={48}
                      className="text-muted-foreground"
                    />
                  }
                  title="Registry Clear"
                  description="System records are currently empty. Start by scanning a new document."
                />
              ) : (
                <>
                  <View className="flex-row justify-between items-center px-2">
                    <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[3px]">
                      Historical Logs
                    </Text>
                    <Pressable
                      onPress={handleClearHistory}
                      className="bg-destructive/10 px-3 py-1 rounded-lg"
                    >
                      <Text className="text-destructive font-black uppercase tracking-widest text-[8px]">
                        Purge All
                      </Text>
                    </Pressable>
                  </View>

                  {history.map((item, index) => (
                    <HistoryCard
                      key={index}
                      item={item}
                      onDelete={() => handleDeleteHistoryItem(index)}
                    />
                  ))}
                </>
              )}
            </View>
          ) : (
            // Scan View
            <View className="gap-6">
              {/* Instructions */}
              <View className="rounded-[40px] border-primary/20 bg-primary/5 p-7">
                <View className="flex-row items-center gap-5">
                  <View className="bg-primary p-4 rounded-[20px] shadow-lg shadow-primary/30">
                    <Icon
                      as={Scan}
                      size={24}
                      className="text-primary-foreground"
                    />
                  </View>
                  <View className="flex-1">
                    <Text className="text-[10px] font-black text-primary uppercase tracking-[2px] mb-1">
                      Protocol Scan
                    </Text>
                    <Text className="text-sm font-bold text-foreground/90 leading-tight">
                      Place ID card within the viewport for automated biometric
                      extraction.
                    </Text>
                  </View>
                </View>
              </View>

              {/* Image picker */}
              <ImagePickerButtons
                onCamera={() => pickImage(true)}
                onGallery={() => pickImage(false)}
                disabled={isProcessing}
              />

              {/* Image preview */}
              {imageUri && (
                <View className="rounded-[44px] overflow-hidden border border-white/10 bg-white/5 shadow-2xl">
                  <View className="p-6 border-b border-white/5 flex-row items-center justify-between">
                    <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[3px]">
                      Optical Capture
                    </Text>
                    <Icon
                      as={ChevronRight}
                      size={12}
                      className="text-muted-foreground"
                    />
                  </View>
                  <Image
                    source={{ uri: imageUri }}
                    className="w-full h-64"
                    resizeMode="cover"
                  />
                </View>
              )}

              {/* Processing indicator */}
              {isProcessing && (
                <Card className="rounded-[44px] border-primary/30 p-10 items-center bg-white/5 shadow-2xl">
                  <View className="h-20 w-20 rounded-full border-4 border-white/5 items-center justify-center">
                    <ActivityIndicator
                      size="large"
                      color="hsl(199, 65%, 50%)"
                    />
                  </View>
                  <Text className="text-[10px] font-black text-primary mt-8 uppercase tracking-[4px]">
                    Analyzing metadata...
                  </Text>
                  <Text className="text-[8px] text-muted-foreground mt-2 uppercase font-black opacity-50">
                    Proprietary Algorithm Active
                  </Text>
                </Card>
              )}

              {/* OCR Results */}
              {ocrData && !isProcessing && (
                <View className="gap-4">
                  <Text className="text-[10px] font-black text-muted-foreground uppercase tracking-[3px] ml-2">
                    Analysis Result
                  </Text>
                  <Card className="rounded-[48px] border-white/10 bg-white/5 shadow-3xl overflow-hidden p-8 px-2">
                    <OcrResultsForm
                      data={ocrData}
                      onChange={handleFieldChange}
                      onSave={handleSave}
                      onClear={() => {
                        setImageUri(null);
                        setOcrData(null);
                      }}
                      isSaving={isSaving}
                    />
                  </Card>
                </View>
              )}
            </View>
          )}
          <View className="h-40" />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
