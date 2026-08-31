# Breathing Game Mobile App

A guided breathing and wellness app built with Expo and React Native.

## Features

- **Breathing Exercises**: Choose from multiple guided breathing practices (Box Breathing, 4-7-8, Calm Release)
- **Progress Tracking**: Monitor your streaks, daily practice time, and session history
- **Stress Compass**: Rate and track stress levels across 10 life areas
- **Journal**: Document your thoughts and reflections
- **Credit System**: Gamified experience with credit-based feature unlocking

## Architecture

```
mobile/
├── app/                  # Expo Router screens
│   ├── (tabs)/          # Tab-based navigation screens
│   │   ├── index.tsx    # Home screen (wrapper)
│   │   ├── progress.tsx # Progress screen (wrapper)
│   │   ├── compass.tsx  # Compass screen (wrapper)
│   │   └── journal.tsx  # Journal screen (wrapper)
│   ├── session.tsx      # Breathing session screen (wrapper)
│   └── _layout.tsx      # Root layout with providers
├── src/
│   ├── config/          # App configuration
│   │   └── theme.ts     # Colors, spacing, constants
│   ├── data/            # Static data and lookups
│   │   ├── practices.ts # Breathing practice definitions
│   │   └── compass.ts   # Stress compass categories
│   ├── hooks/           # React hooks
│   │   └── useAppState.tsx # Global state management
│   ├── screens/         # Screen components
│   │   ├── HomeScreen.tsx
│   │   ├── SessionScreen.tsx
│   │   ├── ProgressScreen.tsx
│   │   ├── CompassScreen.tsx
│   │   └── JournalScreen.tsx
│   ├── services/        # Business logic layer
│   │   └── storage.ts   # AsyncStorage operations
│   ├── types/           # TypeScript type definitions
│   │   └── index.ts
│   └── utils/           # Utility functions
│       └── streak.ts    # Streak calculation logic
└── assets/              # Images, fonts, etc.
```

## Getting Started

### Prerequisites

- Node.js 18+ and npm
- iOS Simulator (Xcode) or Android Studio
- Expo Go app (for physical device testing)

### Installation

```bash
cd mobile
npm install
```

### Running the App

```bash
# Start development server
npm start

# Run on iOS Simulator
npm run ios

# Run on Android Emulator
npm run android

# Run on web
npm run web
```

### From Project Root

```bash
# These commands delegate to the mobile app
npm start
npm run ios
npm run android
```

## Technology Stack

- **Framework**: Expo SDK 57
- **Router**: expo-router (file-based routing)
- **State Management**: React Context API
- **Storage**: @react-native-async-storage/async-storage
- **Animations**: react-native-reanimated
- **UI Components**: expo-linear-gradient, expo-haptics, expo-symbols
- **Language**: TypeScript

## Design Patterns

### Feature-Based Architecture
The codebase follows a feature-based structure with clear separation of concerns:
- **Screens**: Pure presentation components
- **Hooks**: State management and business logic
- **Services**: Data persistence and external integrations
- **Utils**: Pure functions for calculations
- **Types**: Centralized TypeScript definitions

### State Management
Global app state is managed through React Context (`useAppState`), providing:
- Session tracking
- Credit management
- Compass entries
- Journal entries

### Storage Strategy
Local-first approach using AsyncStorage:
- Offline functionality
- Instant UI updates
- Simple CRUD operations through storage service

## Key Features Implementation

### Breathing Sessions
- Timer-based phase transitions
- Animated breathing circle (using `react-native-reanimated`)
- Haptic feedback on phase changes
- Credit-based access control

### Streak System
- Automatic streak calculation based on consecutive days
- Today's and total duration tracking
- Visual feedback on progress screen

### Stress Compass
- 10 life category tracking
- 5-point intensity scale
- Daily entry updates (upsert pattern)

### Journal
- Free-form text entries
- Timestamped records
- Chronological display

## Development Guidelines

### Adding a New Screen
1. Create component in `src/screens/`
2. Add route in `app/` directory
3. Import and export from route file
4. Update tab layout if needed

### Adding New Data Types
1. Define types in `src/types/index.ts`
2. Add storage methods in `src/services/storage.ts`
3. Update state management in `src/hooks/useAppState.tsx`

### Styling Conventions
- Use theme constants from `src/config/theme.ts`
- Follow StyleSheet pattern (no inline styles)
- Maintain consistent spacing and border radius

## Future Enhancements

- Backend API integration
- Cloud sync for data
- Social features (leaderboards, challenges)
- More breathing practices
- Advanced analytics and insights
- Push notifications for reminders

## License

Private project - All rights reserved
