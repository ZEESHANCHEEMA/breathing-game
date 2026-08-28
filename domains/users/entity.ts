import z from 'zod';

export const userSchema = z.object({
    id: z.number(),
    name: z.string(),
    email: z.string(),
    dateBirth: z.date().nullable(),
    gender: z.string().nullable(),
    ageRange: z.string().nullable(),
    dailyTimeCommitment: z.number().nullable(),
    subscriptionStatus: z
        .enum(['FREE', 'PREMIUM_MONTHLY', 'PREMIUM_YEARLY', 'CANCELLED'])
        .default('FREE'),
    subscriptionStartDate: z.date().nullable(),
    subscriptionEndDate: z.date().nullable(),
    revenueCatId: z.string().nullable(),
    lastSubscriptionCheck: z.date().nullable(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export type User = z.infer<typeof userSchema>;
