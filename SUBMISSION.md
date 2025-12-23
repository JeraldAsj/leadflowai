# LeadFlow AI - Interview Test Submission

**Candidate:** Stephen Jerald  
**Date:** December 23, 2024  
**Project:** LeadFlow AI - Lead Management Mobile Application

---

## Project Overview

LeadFlow AI is a React Native mobile application for real estate lead management. The app helps agents track, manage, and prioritize potential property leads with AI-assisted features.

---

## Technology Stack

| Category   | Technology                              |
| ---------- | --------------------------------------- |
| Framework  | React Native with Expo SDK 52           |
| Navigation | Expo Router (file-based routing)        |
| Styling    | NativeWind (TailwindCSS)                |
| Maps       | React Native Maps + Google Maps API     |
| OCR        | @react-native-ml-kit/text-recognition   |
| Location   | Expo Location (GPS + Reverse Geocoding) |
| Storage    | AsyncStorage (local persistence)        |
| Icons      | Lucide React Native                     |
| Language   | TypeScript                              |

---

## Features Implemented

### 1. Lead Dashboard

- Lead cards with match scores and distance
- Sort by Score or Distance
- Filter by match threshold (70%+)
- Ascending/Descending toggle

### 2. Lead Details

- Contact information display
- One-tap phone dialing
- Location with GPS coordinates
- Budget and property details
- Decline lead functionality

### 3. Interactive Map

- Google Maps integration
- Real-time user location tracking
- Lead markers with color coding
- Reverse geocoding for location name
- "My Location" center button

### 4. OCR Scanner

- Camera/Gallery image capture
- ML Kit text recognition
- Editable extracted fields
- History with persistence
- Individual/bulk delete

### 5. AI Chat Interface

- Conversational UI
- Lead recommendations
- Tappable lead cards

### 6. Notification System

- Simulated push notifications
- Accept/Reject actions
- Full-screen modal display

### 7. Declined Leads Archive

- View rejected leads
- Chronological listing

---

## Build & Run Instructions

```bash
# Install dependencies
bun install

# Start development server
bun start

# Build for Android (Development)
eas build --profile development --platform android

# Build for Android (Preview/APK)
eas build --profile preview --platform android
```

---

## Project Structure

```
app/
├── (tabs)/           # Tab screens
│   ├── index.tsx     # Dashboard
│   ├── map.tsx       # Map view
│   ├── ocr.tsx       # OCR scanner
│   └── chat.tsx      # AI chat
├── lead/[id].tsx     # Lead details
├── notification.tsx  # Notification modal
└── declined.tsx      # Declined leads

components/
├── ui/               # Reusable UI components
├── leads/            # Lead-specific components
├── dashboard/        # Dashboard components
├── chat/             # Chat components
└── ocr/              # OCR components

hooks/                # Custom React hooks
lib/                  # Utilities and helpers
types/                # TypeScript definitions
```

---

## Key Technical Highlights

1. **Battery-Optimized Location** - Updates every 2 minutes (active) / 5 minutes (idle)
2. **Offline-First Storage** - AsyncStorage for local persistence
3. **Type-Safe** - Full TypeScript implementation
4. **Modern UI** - Premium glassmorphic design with blue theme
5. **Native OCR** - ML Kit integration for ID card scanning

---

## APK Download

[Build in progress - EAS Build]

---

_Thank you for reviewing my submission!_
