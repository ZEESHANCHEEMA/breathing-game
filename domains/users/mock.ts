import type { User } from './entity';

export const USER_MOCK: User = {
    id: 0,
    name: '',
    email: '',
    dateBirth: null,
    gender: null,
    ageRange: null,
    dailyTimeCommitment: null,
    subscriptionStatus: 'FREE',
    subscriptionStartDate: null,
    subscriptionEndDate: null,
    revenueCatId: null,
    lastSubscriptionCheck: null,
    createdAt: new Date(),
    updatedAt: new Date(),
};
