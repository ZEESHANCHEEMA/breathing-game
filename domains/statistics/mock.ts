import { Statistics } from './entity';

export const STATISTICS_INITIAL_PAYLOAD: Omit<
    Statistics,
    'id' | 'createdAt' | 'updatedAt' | 'userId'
> = {
    empathyGamePlayCount: 0,
    coreFeelingCounts: {
        sad: 0,
        angry: 0,
        scared: 0,
        peaceful: 0,
        happy: 0,
        powerful: 0,
    },
    energyLevelCounts: {
        DONT_KNOW: 0,
        INTENSE_NEGATIVE: 0,
        LOW_ENERGY: 0,
        PEAK_POSITIVE: 0,
        POSITIVE_CALM: 0,
        STRESSED: 0,
    },
    totalScreenTime: 0,
    totalDaysOfUsage: 0,
    resetDate: null,
};

export const STATISTICS_MOCK: Statistics = {
    id: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 0,
    ...STATISTICS_INITIAL_PAYLOAD,
};
