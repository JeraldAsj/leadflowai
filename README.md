# LeadFlow AI

<p align="center">
  <img src="./assets/images/icon.png" alt="LeadFlow AI Logo" width="120" height="120" />
</p>

<p align="center">
  <strong>AI-Powered Lead Management for Real Estate Professionals</strong>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/Expo-54-000020?logo=expo" alt="Expo" />
  <img src="https://img.shields.io/badge/React_Native-0.81-61DAFB?logo=react" alt="React Native" />
  <img src="https://img.shields.io/badge/TypeScript-5.9-3178C6?logo=typescript" alt="TypeScript" />
  <img src="https://img.shields.io/badge/NativeWind-4.2-06B6D4?logo=tailwindcss" alt="NativeWind" />
</p>

---

## 📱 Features

| Feature                | Description                                            |
| ---------------------- | ------------------------------------------------------ |
| **Smart Dashboard**    | View qualified leads sorted by match score or distance |
| **AI Chat Search**     | Natural language queries to find relevant leads        |
| **OCR Scanner**        | Extract contact info from ID cards using ML Kit        |
| **Interactive Map**    | Visualize leads on a location-based map                |
| **Push Notifications** | Real-time lead alerts with accept/decline              |
| **Pull-to-Refresh**    | Sync latest data across all screens                    |

---

## 🛠 Tech Stack

| Category   | Technology                      |
| ---------- | ------------------------------- |
| Framework  | Expo SDK 54 + React Native 0.81 |
| Navigation | Expo Router (file-based)        |
| Styling    | NativeWind (TailwindCSS)        |
| Icons      | Lucide React Native             |
| Maps       | React Native Maps               |
| OCR        | ML Kit Text Recognition         |
| Storage    | AsyncStorage                    |

---

## 📁 Project Structure

```
app/                    # Screens (Expo Router)
├── (tabs)/             # Tab navigation
│   ├── index.tsx       # Dashboard
│   ├── chat.tsx        # AI Chat
│   ├── ocr.tsx         # OCR Scanner
│   └── map.tsx         # Map View
├── lead/[id].tsx       # Lead details
├── notification.tsx    # Notification modal
└── declined.tsx        # Declined leads

components/             # Reusable components
├── common/             # Shared (headers, cards)
├── chat/               # Chat components
├── dashboard/          # Dashboard components
├── leads/              # Lead cards + skeletons
├── notification/       # Notification UI
├── ocr/                # OCR components
└── ui/                 # Base primitives

types/                  # TypeScript interfaces
hooks/                  # Custom hooks
lib/                    # Utilities
```

---

## 🚀 Getting Started

### Prerequisites

- Node.js 18+
- Bun (recommended) or npm
- Expo CLI
- Android Studio / Xcode (for native builds)

### Installation

```bash
# 1. Clone the repository
git clone <repo-url>
cd leadflowai

# 2. Install dependencies
bun install

# 3. Start development server
bun start
```

### Running on Device

```bash
# Android
bun android

# iOS
bun ios

# Web (limited support)
bun web
```

---

## � Production Build (EAS)

### Setup

```bash
# Install EAS CLI
npm install -g eas-cli

# Login to Expo
eas login

# Configure project
eas build:configure
```

### Build Commands

```bash
# Development build
eas build --profile development --platform android
eas build --profile development --platform ios

# Preview build (internal testing)
eas build --profile preview --platform all

# Production build
eas build --profile production --platform android
eas build --profile production --platform ios

# Submit to stores
eas submit --platform android
eas submit --platform ios
```

---

## 🎨 App Icons & Assets

| Asset         | Path                                | Size      |
| ------------- | ----------------------------------- | --------- |
| App Icon      | `./assets/images/icon.png`          | 1024x1024 |
| Adaptive Icon | `./assets/images/adaptive-icon.png` | 1024x1024 |
| Splash Icon   | `./assets/images/splash-icon.png`   | 200x200   |
| Favicon       | `./assets/images/favicon.png`       | 48x48     |

---

## 📜 Scripts

| Command       | Description           |
| ------------- | --------------------- |
| `bun start`   | Start Expo dev server |
| `bun android` | Run on Android        |
| `bun ios`     | Run on iOS            |
| `bun lint`    | Run ESLint            |

---

## 🔧 Environment Setup

### Google Maps API

Add your API key in `app.json`:

```json
"android": {
  "config": {
    "googleMaps": {
      "apiKey": "YOUR_API_KEY"
    }
  }
}
```

---

## 📝 Changelog

### v1.0.0 (Current)

- Initial release
- Dashboard with lead cards
- AI-powered chat search
- OCR scanning with ML Kit
- Interactive map view
- Push notification system
- Pull-to-refresh support
- Loading skeletons

---

## ⚠️ Known Issues

| Issue                                  | Status   | Workaround                 |
| -------------------------------------- | -------- | -------------------------- |
| Map may not load on Android emulator   | Known    | Use physical device        |
| OCR accuracy varies with image quality | Expected | Use well-lit, clear images |

---

## 🤝 Contributing

1. Fork the repository
2. Create feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

---

## 📄 License

Private - All rights reserved.

---

<p align="center">
  Made with ❤️ by Stephen Jerald
</p>
