# Mobile App Architecture

## Overview

The Breathing Game mobile app follows a **feature-based architecture** with clear separation of concerns, making it maintainable, testable, and scalable.

## Design Principles

### 1. Separation of Concerns
- **Screens**: Pure presentation components
- **Hooks**: State management and business logic
- **Services**: Data persistence and external integrations
- **Utils**: Pure functions for calculations
- **Data**: Static configurations and constants

### 2. Offline-First
- Local storage using AsyncStorage
- Works without internet connection
- Ready for backend integration when needed

### 3. Type Safety
- TypeScript throughout
- Centralized type definitions
- No `any` types

### 4. Scalability
- Easy to add new features
- Component reusability
- Clear data flow

## Folder Structure

```
mobile/
├── app/                           # Expo Router (file-based routing)
│   ├── _layout.tsx               # Root layout with providers
│   ├── session.tsx               # Breathing session (wrapper)
│   └── (tabs)/                   # Tab navigation group
│       ├── _layout.tsx           # Tab navigator configuration
│       ├── index.tsx             # Home screen (wrapper)
│       ├── progress.tsx          # Progress screen (wrapper)
│       ├── compass.tsx           # Compass screen (wrapper)
│       └── journal.tsx           # Journal screen (wrapper)
│
├── src/                          # Source code (business logic)
│   ├── config/                   # Configuration
│   │   └── theme.ts             # Colors, spacing, constants
│   │
│   ├── data/                     # Static data
│   │   ├── practices.ts         # Breathing practices
│   │   └── compass.ts           # Stress compass categories
│   │
│   ├── hooks/                    # React hooks
│   │   └── useAppState.tsx      # Global state management
│   │
│   ├── screens/                  # Screen components
│   │   ├── HomeScreen.tsx       # Home with practices list
│   │   ├── SessionScreen.tsx    # Animated breathing session
│   │   ├── ProgressScreen.tsx   # Stats and history
│   │   ├── CompassScreen.tsx    # Stress tracking
│   │   └── JournalScreen.tsx    # Journal entries
│   │
│   ├── services/                 # Business logic layer
│   │   └── storage.ts           # AsyncStorage operations
│   │
│   ├── types/                    # TypeScript definitions
│   │   └── index.ts             # All type definitions
│   │
│   └── utils/                    # Utility functions
│       └── streak.ts            # Streak calculations
│
├── assets/                       # Static assets
│   ├── images/
│   └── fonts/
│
├── app.json                      # Expo configuration
├── package.json                  # Dependencies
├── tsconfig.json                 # TypeScript config
└── README.md                     # Documentation
```

## Data Flow

```
┌─────────────────────────────────────────────────────────┐
│                     User Interaction                     │
│                  (Screen Component)                      │
└────────────────────┬────────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────────────────┐
│              useAppState Hook (Context)                  │
│  - Manages global state (credits, sessions, etc.)       │
│  - Exposes actions (completeSession, saveCompass, etc.) │
└────────────────────┬────────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────────────────┐
│                  Storage Service                         │
│  - AsyncStorage read/write operations                   │
│  - Data serialization/deserialization                   │
└────────────────────┬────────────────────────────────────┘
                     │
                     ↓
┌─────────────────────────────────────────────────────────┐
│                  AsyncStorage (Device)                   │
│  - Persistent local storage                             │
└─────────────────────────────────────────────────────────┘
```

## Key Components

### 1. State Management (`src/hooks/useAppState.tsx`)

React Context-based global state:
- **Credits**: User's available credits
- **Sessions**: Practice history
- **Compass**: Stress ratings
- **Journal**: Journal entries

**Actions:**
- `completeSession()`: Save practice and deduct credits
- `saveCompass()`: Upsert stress rating
- `addJournal()`: Add journal entry

### 2. Storage Service (`src/services/storage.ts`)

Abstraction over AsyncStorage:
- JSON serialization/deserialization
- Error handling
- Type-safe operations

**API:**
```typescript
storageService.getSessions()
storageService.saveSession({ practiceId, duration })
storageService.getCredits()
storageService.setCredits(value)
storageService.getCompassEntries()
storageService.upsertCompassEntry({ category, intensity, day })
storageService.getJournalEntries()
storageService.saveJournalEntry({ title, content })
```

### 3. Screens

Presentation components that:
- Use `useAppState` hook for data and actions
- Handle user interactions
- Render UI based on state

**Screen Patterns:**
- Import from `@/src/*` (absolute imports)
- Use theme constants for styling
- Keep business logic in hooks/services
- Handle loading and error states

### 4. Routing (`app/`)

Expo Router with file-based routing:
- Each file in `app/` becomes a route
- Folders with `()` are layout groups (don't affect URL)
- `_layout.tsx` files define nested layouts

**Route Structure:**
```
/ (tabs)
  ├── / (index)        → Home
  ├── /progress        → Progress
  ├── /compass         → Compass
  └── /journal         → Journal
/session               → Breathing session
```

## Adding New Features

### Example: Add Achievements Feature

1. **Define Types** (`src/types/index.ts`)
```typescript
export type Achievement = {
  id: string;
  name: string;
  description: string;
  unlocked: boolean;
  unlockedAt?: string;
};
```

2. **Add Storage Methods** (`src/services/storage.ts`)
```typescript
async getAchievements(): Promise<Achievement[]> {
  return readJson('bg.achievements', []);
}

async unlockAchievement(id: string): Promise<Achievement[]> {
  // Implementation
}
```

3. **Update State** (`src/hooks/useAppState.tsx`)
```typescript
const [achievements, setAchievements] = useState<Achievement[]>([]);

const unlockAchievement = useCallback(async (id: string) => {
  const next = await storageService.unlockAchievement(id);
  setAchievements(next);
}, []);
```

4. **Create Screen** (`src/screens/AchievementsScreen.tsx`)
```typescript
export default function AchievementsScreen() {
  const { achievements } = useAppState();
  // Render achievements
}
```

5. **Add Route** (`app/(tabs)/achievements.tsx`)
```typescript
import AchievementsScreen from '@/src/screens/AchievementsScreen';
export default AchievementsScreen;
```

6. **Update Tab Layout** (`app/(tabs)/_layout.tsx`)
```typescript
<Tabs.Screen
  name="achievements"
  options={{ title: 'Achievements' }}
/>
```

## Best Practices

### 1. Component Structure
```typescript
// Imports
import { ... } from 'react-native';
import { ... } from '@/src/...';

// Types (if needed)
type Props = { ... };

// Main component
export default function ComponentName() {
  // Hooks
  const { state, actions } = useAppState();
  const [localState, setLocalState] = useState();

  // Effects
  useEffect(() => { ... }, []);

  // Handlers
  function handleAction() { ... }

  // Render
  return ( ... );
}

// Sub-components (if needed)
function SubComponent() { ... }

// Styles
const styles = StyleSheet.create({ ... });
```

### 2. Styling
- Use theme constants (`colors`, `spacing`, `borderRadius`)
- Create StyleSheet objects (no inline styles)
- Keep styles at bottom of file
- Use consistent naming (camelCase)

### 3. State Management
- Global state → `useAppState`
- Local UI state → `useState`
- Side effects → `useEffect`
- Derived state → `useMemo`

### 4. Error Handling
```typescript
try {
  await storageService.saveSession(...);
} catch (error) {
  console.error('Failed to save session:', error);
  Alert.alert('Error', 'Could not save session');
}
```

### 5. Type Safety
- Define all types in `src/types/index.ts`
- Avoid `any` types
- Use proper TypeScript for function signatures
- Leverage IDE autocomplete

## Performance Optimization

### Current Optimizations
1. **Memoization**: `useMemo` for expensive calculations
2. **Callbacks**: `useCallback` for stable function references
3. **List Rendering**: Proper `key` props on lists
4. **Lazy Loading**: Dynamic imports where appropriate

### Future Optimizations
- React.memo for expensive components
- FlatList for long lists
- Image optimization
- Code splitting

## Testing Strategy

### Unit Tests
- Utils (streak calculations)
- Services (storage operations)
- Custom hooks (state management)

### Integration Tests
- Screen interactions
- Navigation flows
- End-to-end user journeys

### Testing Tools
- Jest (unit tests)
- React Native Testing Library
- Detox (E2E testing)

## Future Backend Integration

When ready to add backend:

1. **Create API Client** (`src/services/api.ts`)
```typescript
export const apiClient = {
  async getSessions() {
    const response = await fetch(`${API_URL}/sessions`);
    return response.json();
  },
  // ... other endpoints
};
```

2. **Update Storage Service** to sync with API
```typescript
async saveSession(input) {
  // Save locally first
  const session = await localSave(input);
  
  // Sync to backend (fire and forget or wait)
  apiClient.createSession(session).catch(console.error);
  
  return session;
}
```

3. **Add Sync Logic** for offline/online transitions
```typescript
useEffect(() => {
  const unsubscribe = NetInfo.addEventListener(state => {
    if (state.isConnected) {
      syncPendingChanges();
    }
  });
  return unsubscribe;
}, []);
```

## Dependencies

### Core
- `expo` - Framework
- `react`, `react-native` - UI framework
- `expo-router` - Routing

### UI & UX
- `react-native-reanimated` - Animations
- `expo-linear-gradient` - Gradients
- `expo-haptics` - Haptic feedback
- `expo-symbols` - SF Symbols icons
- `react-native-safe-area-context` - Safe area handling

### Storage
- `@react-native-async-storage/async-storage` - Local persistence

### Development
- `typescript` - Type safety
- `@types/*` - Type definitions

## Maintenance

### Regular Tasks
1. Update dependencies monthly
2. Review and refactor complex components
3. Monitor app size and performance
4. Update documentation
5. Add tests for new features

### Code Quality
- Follow TypeScript strict mode
- Use ESLint and Prettier
- Write meaningful commit messages
- Keep functions small and focused
- Document complex logic

## Resources

- [Expo Documentation](https://docs.expo.dev/)
- [React Native Documentation](https://reactnative.dev/)
- [React Navigation](https://reactnavigation.org/)
- [TypeScript Handbook](https://www.typescriptlang.org/docs/)
