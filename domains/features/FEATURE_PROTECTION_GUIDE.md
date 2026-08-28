# Feature Protection Guide

This document outlines where each feature should be protected with middleware.

## Credit-Based Features (Require Credits OR Subscription)

### 1. BREATHING_EXERCISE (10 credits)

- **Endpoint**: `POST /users/:id/practices_sessions`
- **Status**: ✅ Protected
- **Middleware**: `verifyCreditFeatureAccess('BREATHING_EXERCISE')`
- **Location**: `src/server/routes/users/practicesSessions.ts`

### 2. DAILY_AFFIRMATION (20 credits)

- **Endpoints**:
    - `GET /users/:id/daily_affirmations/today`
    - `GET /users/:id/daily_affirmations`
    - `POST /users/:id/daily_affirmations`
- **Status**: ✅ Protected
- **Middleware**: `verifyCreditFeatureAccess('DAILY_AFFIRMATION', { autoDeduct: true })`
- **Location**: `src/server/routes/users/dailyAffirmations.ts`

### 3. MYSTERY_CHALLENGE (50 credits)

- **Endpoints**:
    - `GET /users/:id/mystery_challenges`
    - `POST /users/:id/mystery_challenges`
    - `PATCH /users/:id/mystery_challenges/:challengeId`
- **Status**: ✅ Protected
- **Middleware**: `verifyCreditFeatureAccess('MYSTERY_CHALLENGE', { autoDeduct: true })`
- **Location**: `src/server/routes/users/mysteryChallenges.ts`

---

## Locked Features (Require Subscription Only)

### 4. SEVEN_DAY_CHALLENGE

- **Endpoint**: `PATCH /users/:id/summary/challenge_checkin`
- **Status**: ✅ Protected (via `protectAllChallenges()`)
- **Middleware**: `protectAllChallenges()` or `verifyLockedFeatureAccess('SEVEN_DAY_CHALLENGE')`
- **Location**: `src/server/routes/users/summary.ts`

### 5. FOURTEEN_DAY_CHALLENGE

- **Endpoint**: `PATCH /users/:id/summary/challenge_checkin` (shared endpoint)
- **Status**: ✅ Protected (via `protectAllChallenges()`)
- **Middleware**: `protectAllChallenges()` or `verifyLockedFeatureAccess('FOURTEEN_DAY_CHALLENGE')`
- **Note**: Currently uses shared challenge endpoint

### 6. TWENTY_EIGHT_DAY_CHALLENGE

- **Endpoint**: `PATCH /users/:id/summary/challenge_checkin` (shared endpoint)
- **Status**: ✅ Protected (via `protectAllChallenges()`)
- **Middleware**: `protectAllChallenges()` or `verifyLockedFeatureAccess('TWENTY_EIGHT_DAY_CHALLENGE')`
- **Note**: Currently uses shared challenge endpoint

### 7. Tasks (Part of Challenges)

- **Endpoints**:
    - `POST /users/:id/tasks`
    - `GET /users/:id/tasks`
    - `PATCH /users/:id/tasks`
    - `DELETE /users/:id/tasks/alt_ids`
- **Status**: ✅ Protected
- **Middleware**: `verifyLockedFeatureAccess('SEVEN_DAY_CHALLENGE')`
- **Location**: `src/server/routes/users/tasks.ts`

### 8. AI_REFLECTIONS

- **Endpoints**:
    - `GET /users/:id/ai_reflections`
    - `POST /users/:id/ai_reflections`
- **Status**: ✅ Protected
- **Middleware**: `verifyLockedFeatureAccess('AI_REFLECTIONS')`
- **Location**: `src/server/routes/users/aiReflections.ts`

### 9. SLEEP_AUDIOS

- **Endpoints**:
    - `GET /users/:id/sleep_audios`
    - `POST /users/:id/sleep_audios`
    - `PATCH /users/:id/sleep_audios/:audioId`
- **Status**: ✅ Protected
- **Middleware**: `verifyLockedFeatureAccess('SLEEP_AUDIOS')`
- **Location**: `src/server/routes/users/sleepAudios.ts`

### 10. COMMUNITY_FEATURES

- **Endpoints**:
    - `GET /community/feed`
    - `GET /community/stats/daily`
    - `GET /users/:id/community/posts`
    - `POST /users/:id/community/posts`
- **Status**: ✅ Protected
- **Middleware**: `verifyLockedFeatureAccess('COMMUNITY_FEATURES')`
- **Location**: `src/server/routes/users/community.ts`, `src/server/routes/community.ts`

### 11. Journals

- **Endpoints**:
    - `GET /users/:id/journal_entries`
    - `POST /users/:id/journal_entries`
- **Status**: ✅ Protected
- **Middleware**: `verifySubscriptionAccess()`
- **Location**: `src/server/routes/users/journalEntries.ts`

---

## Summary

### ✅ Currently Protected

1. Breathing Exercises (credits - 10 credits)
2. Daily Affirmations (credits - 20 credits)
3. Mystery Challenges (credits - 50 credits)
4. Challenge Checkins (subscription - all types)
5. Tasks (subscription)
6. Journals (subscription)
7. AI Reflections (subscription)
8. Sleep Audios (subscription)
9. Community Features (subscription)

### ✅ All Features Implemented

All features from the pricing model have been implemented with proper middleware protection:

1. ✅ Daily Affirmations (credit-based, 20 credits)
2. ✅ Mystery Challenge (credit-based, 50 credits)
3. ✅ AI Reflections (subscription-only)
4. ✅ Sleep Audios (subscription-only)
5. ✅ Community Features (subscription-only)

---

## Usage Examples

### For Credit Features:

```typescript
import { verifyCreditFeatureAccess } from '@/domains/features/guard';

instanceWithPrefix.addHook(
    'preHandler',
    verifyCreditFeatureAccess('DAILY_AFFIRMATION', { autoDeduct: true }),
);
```

### For Locked Features:

```typescript
import { verifyLockedFeatureAccess } from '@/domains/features/guard';

instanceWithPrefix.addHook(
    'preHandler',
    verifyLockedFeatureAccess('AI_REFLECTIONS'),
);
```

### For All Challenges:

```typescript
import { protectAllChallenges } from '@/domains/features/guardHelpers';

instanceWithPrefix.addHook('preHandler', protectAllChallenges());
```
