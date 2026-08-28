import z from 'zod';

export const creditSchema = z.object({
    id: z.number(),
    balance: z.number(),
    totalPurchased: z.number(),
    totalSpent: z.number(),
    createdAt: z.date(),
    updatedAt: z.date(),
    userId: z.number(),
});

export type Credit = z.infer<typeof creditSchema>;

export const creditTransactionTypeSchema = z.enum([
    'PURCHASE',
    'DEDUCTION',
    'BONUS',
    'REFUND',
]);

export const featureTypeSchema = z.enum([
    'DAILY_AFFIRMATION',
    'BREATHING_EXERCISE',
    'MYSTERY_CHALLENGE',
    'OTHER',
]);

export const packageTypeSchema = z.enum([
    'STARTER_PACK',
    'VALUE_PACK',
    'GROWTH_PACK',
    'SUBSCRIPTION_BONUS',
]);

export const creditTransactionSchema = z.object({
    id: z.number(),
    amount: z.number(),
    type: creditTransactionTypeSchema,
    featureType: featureTypeSchema.nullable().optional(),
    packageType: packageTypeSchema.nullable().optional(),
    metadata: z
        .object({
            description: z.string().optional(),
            previousBalance: z.number().optional(),
            newBalance: z.number().optional(),
        })
        .catchall(z.any())
        .nullable()
        .optional(),
    createdAt: z.date(),
    userId: z.number(),
});

export type CreditTransaction = z.infer<typeof creditTransactionSchema>;

export type CreditTransactionType = z.infer<typeof creditTransactionTypeSchema>;
export type FeatureType = z.infer<typeof featureTypeSchema>;
export type PackageType = z.infer<typeof packageTypeSchema>;
