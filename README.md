# Breathing Game

A comprehensive wellness application with guided breathing exercises, progress tracking, stress compass, and journaling features.

## Project Structure

This monorepo contains:

### Mobile App (Primary)
**Location**: `/mobile`

A fully functional React Native mobile app built with Expo. See [mobile/README.md](./mobile/README.md) for detailed documentation.

**Key Features:**
- Guided breathing exercises (Box Breathing, 4-7-8, Calm Release)
- Streak tracking and progress monitoring
- Stress compass for rating stress across 10 life areas
- Personal journaling
- Credit-based gamification system
- Offline-first with local storage

**Architecture Highlights:**
```
mobile/
├── app/              # Expo Router screens (file-based routing)
├── src/
│   ├── config/      # Theme, constants
│   ├── data/        # Static data (practices, categories)
│   ├── hooks/       # React hooks (useAppState)
│   ├── screens/     # Screen components
│   ├── services/    # Business logic (storage)
│   ├── types/       # TypeScript definitions
│   └── utils/       # Utility functions (streak calculations)
└── assets/          # Images, fonts
```

**Tech Stack:**
- Expo SDK 57
- React Native with TypeScript
- expo-router (file-based routing)
- React Context API (state management)
- AsyncStorage (local persistence)
- react-native-reanimated (animations)

### Backend API
**Location**: `/` (root)

A Fastify-based REST API that provides:
- User authentication and authorization
- Practice session storage
- Stress compass data management
- Journal entries
- Subscription and credit management
- Feature protection

**Tech Stack:**
- Fastify (Node.js framework)
- PostgreSQL with Drizzle ORM
- TypeScript
- JWT authentication

### Web Admin Client
**Location**: `/client`

React-based web admin interface for managing the backend.

## Quick Start

### Run Mobile App

```bash
cd mobile
npm install
npm run ios     # iOS Simulator
npm run android # Android Emulator
npm start       # Development server
```

Or from project root:

```bash
npm start       # Delegates to mobile app
npm run ios
npm run android
```

### Run Backend API

```bash
# Install dependencies
npm install

# Set up environment
cp .env.example .env
# Edit .env with your database credentials

# Run migrations
npm run db:migrate

# Start server
npm run dev
```

### Run Web Client

```bash
cd client
npm install
npm run dev
```

## Architecture Decision: Mobile-First

This project has been structured with the mobile app as the primary interface:

1. **Independent Mobile App**: The mobile app uses local storage (AsyncStorage) and can function completely offline without backend connectivity.

2. **Backend as Optional Extension**: The backend API exists to provide:
   - Multi-device sync
   - Cloud backup
   - Advanced analytics
   - Social features (future)
   - Web-based admin interface

3. **Clean Separation**: The mobile app doesn't import or depend on backend code, maintaining clear boundaries and enabling independent development and deployment.

## Development Workflow

### Mobile Development

1. Make changes in `/mobile/src`
2. Test on iOS/Android simulators
3. Use hot reload for instant feedback
4. Deploy via Expo EAS or standalone builds

### Backend Development

1. Update API endpoints in `/server/routes`
2. Add business logic in `/domains`
3. Update database schema in `/infra/db/schema`
4. Test with web client or API client

### Adding Features

For mobile-only features:
- Add types in `/mobile/src/types`
- Create services in `/mobile/src/services`
- Implement UI in `/mobile/src/screens`
- Update state management in `/mobile/src/hooks`

For full-stack features:
1. Design mobile UI and local behavior first
2. Add backend endpoints and database models
3. Integrate mobile app with API calls
4. Update web admin if needed

## Deployment

### Mobile App
- **Development**: Expo Go app
- **Production**: 
  - iOS: App Store via EAS Build
  - Android: Google Play via EAS Build
  - Web: Static export or Netlify/Vercel

### Backend
- Docker container deployment
- Environment variables for configuration
- PostgreSQL database (AWS RDS, Supabase, etc.)

### Web Client
- Static build deployment (Netlify, Vercel, S3)
- Connects to backend API

## Environment Variables

### Backend (`.env`)
```env
DATABASE_URL=postgresql://...
JWT_SECRET=your_secret_key
PORT=3000
```

### Mobile (`mobile/.env`)
```env
API_BASE_URL=https://api.breathinggame.com
```

## Contributing

See individual README files in each subdirectory for specific development guidelines:
- [Mobile App Guide](./mobile/README.md)
- Backend API documentation (coming soon)
- Web Client documentation (coming soon)

## License

Private project - All rights reserved
