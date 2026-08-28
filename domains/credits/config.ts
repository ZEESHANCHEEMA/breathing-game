import { FeatureType, PackageType } from './entity';

// Credit costs per feature
export const FEATURE_COSTS: Record<FeatureType, number> = {
    DAILY_AFFIRMATION: 20,
    BREATHING_EXERCISE: 10,
    MYSTERY_CHALLENGE: 50,
    OTHER: 0,
};

// Credit packages
export const CREDIT_PACKAGES: Record<
    Exclude<PackageType, 'SUBSCRIPTION_BONUS'>,
    { price: number; credits: number }
> = {
    STARTER_PACK: { price: 0.99, credits: 100 },
    VALUE_PACK: { price: 4.99, credits: 600 },
    GROWTH_PACK: { price: 9.99, credits: 1300 },
};

// Features that are completely locked for free users
export const LOCKED_FEATURES = [
    'SEVEN_DAY_CHALLENGE',
    'FOURTEEN_DAY_CHALLENGE',
    'TWENTY_EIGHT_DAY_CHALLENGE',
    'AI_REFLECTIONS',
    'SLEEP_AUDIOS',
    'COMMUNITY_FEATURES',
] as const;

export type LockedFeature = (typeof LOCKED_FEATURES)[number];
