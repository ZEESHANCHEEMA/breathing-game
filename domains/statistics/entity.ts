import z from 'zod';

export const statisticsSchema = z.object({
    id: z.number(),
    empathyGamePlayCount: z.number(),
    coreFeelingCounts: z.object({
        sad: z.number(),
        angry: z.number(),
        scared: z.number(),
        peaceful: z.number(),
        happy: z.number(),
        powerful: z.number(),
    }),
    energyLevelCounts: z.object({
        PEAK_POSITIVE: z.number(),
        POSITIVE_CALM: z.number(),
        LOW_ENERGY: z.number(),
        STRESSED: z.number(),
        INTENSE_NEGATIVE: z.number(),
        DONT_KNOW: z.number(),
    }),
    totalScreenTime: z.number(),
    totalDaysOfUsage: z.number(),
    resetDate: z.date().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
    userId: z.number().nullable(),
});

export type Statistics = z.infer<typeof statisticsSchema>;
