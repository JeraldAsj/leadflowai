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

# Feature Testing Walkthrough

This section provides step-by-step instructions for testing all major features of the application.

---

## 1. Dashboard (Leads Tab)

The Dashboard displays all leads with sorting and filtering capabilities.

### Testing Steps

1. **Open the app** - The Dashboard is the default screen
2. **View Lead Cards** - Each lead shows name, location, match score, address, and distance
3. **Test Sort by Score** - Tap "Score" button to sort leads by match percentage
4. **Test Sort by Range** - Tap "Range" button to sort leads by distance
5. **Toggle Sort Order** - Tap the ↑/↓ arrow to switch between ascending/descending
6. **Toggle Precision Scan** - Enable the filter to show only leads with 70%+ match score
7. **Tap a Lead Card** - Opens the Lead Details screen

### Expected Behavior

- Leads should reorder when switching sort options
- Filter toggle should hide leads below 70% threshold
- Cards display "Prime Match" badge for best matches

---

## 2. Lead Details Screen

Accessed by tapping any lead card from the Dashboard.

### Testing Steps

1. **View Contact Information** - Phone and email are displayed
2. **View Location Details** - Address with GPS coordinates
3. **View Project Parameters** - Property type, budget, area
4. **View Operational Timeline** - Closing window and priority level
5. **Tap "Contact Lead"** - Should open the phone dialer with lead's number
6. **Tap "Dismiss from active directory"** - Moves lead to declined list

### Expected Behavior

- Contact Lead button opens phone dialer
- Decline action navigates to Declined Leads screen

---

## 3. Map Screen

Shows leads on a real Google Map with user location.

### Testing Steps

1. **Navigate to Map tab** - Tap the map icon in the bottom navigation
2. **Grant Location Permission** - Allow location access when prompted
3. **View Current Location** - Blue dot shows your position
4. **View Lead Markers** - Colored pins show lead locations
5. **Tap the Crosshair Button** - Centers map on your current location
6. **View Location Name** - Bottom panel shows your current city/area
7. **View Nearest Lead** - Bottom panel displays the closest lead

### Expected Behavior

- Map centers on user location
- Location name updates via reverse geocoding
- Marker colors: Green (nearest), Blue (high score), Amber (other)

> **Tip:** If lead markers are not visible, zoom out the map to see all markers in your area.

---

## 4. OCR Scanner Screen

Captures ID cards and extracts information using ML Kit.

### Testing Steps

1. **Navigate to OCR tab** - Tap the scan icon
2. **View Capture Mode** - Default view with instructions
3. **Tap Camera Button** - Opens device camera to capture ID
4. **Accept Permission** - Grant camera/gallery permission when prompted
5. **Tap Gallery Button** - Opens photo library to select image
6. **Processing** - Shows loading indicator while extracting text
7. **View Results** - Extracted name, DOB, ID number displayed
8. **Edit Fields** - Tap any field to correct extracted data
9. **Save Data** - Tap "Commit to Registry" button to save
10. **Clear Data** - Tap "Clear" to reset the form
11. **Switch to Archives** - Tap "Archives" tab to view history
12. **Delete a Record** - Tap X button on any history item
13. **Clear All History** - Tap "Purge All" button

### Expected Behavior

- Camera/Gallery permission requested on first use
- OCR extracts text from ID card images
- Data can be edited before saving
- History persists across app restarts

---

## 5. Chat Screen

AI assistant interface for lead queries.

### Testing Steps

1. **Navigate to Chat tab** - Tap the message icon
2. **View Chat Interface** - Empty chat with input field
3. **Type a Message** - Enter text in the input field
4. **Send Message** - Tap the send button
5. **View Response** - AI responds with relevant lead info
6. **Tap Suggested Lead** - Opens Lead Details screen

### Expected Behavior

- Messages appear with gradient styling for user messages
- AI responses are in white bubbles
- Lead cards in chat are tappable

---

## 6. Declined Leads Screen

Archive of rejected leads.

### Testing Steps

1. **Access from Lead Details** - Decline a lead to navigate here
2. **Or tap "Archives" link** - If available on Dashboard
3. **View Declined Leads** - List of previously declined leads
4. **Review Lead Details** - Each shows name, location, score, date

### Expected Behavior

- Declined leads appear in chronological order
- Back button returns to previous screen

---

## 7. Notification System

Simulated push notifications for new leads.

### Testing Steps

1. **Wait for Notification** - Appears 1-3 minutes after app launch
2. **View Notification Screen** - Full-screen modal with lead details
3. **Tap "Accept"** - Accepts lead and navigates to Lead Details
4. **Tap "Reject"** - Closes notification and dismisses lead

### Expected Behavior

- Notifications appear periodically
- Accept navigates to lead details
- Reject moves lead to Declined Leads archive

---

## Troubleshooting

### Navigation Context Error

If you see "Couldn't find a navigation context" error:

- Make sure you're using the **development build**, not Expo Go
- Press `s` in terminal to switch to development client

### Map Not Loading

- Verify Google Maps API key in `app.json`
- Ensure API key has Maps SDK for Android enabled

### OCR Not Working

- OCR requires the development build (uses native ML Kit)
- Cannot test OCR in Expo Go

---

_Thank you for reviewing my submission!_

_LeadFlow AI v1.0.0_
