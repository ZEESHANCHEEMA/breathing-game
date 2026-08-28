import z from 'zod';

export const subscriptionStatusSchema = z.enum([
    'FREE',
    'PREMIUM_MONTHLY',
    'PREMIUM_YEARLY',
    'CANCELLED',
]);

export type SubscriptionStatus = z.infer<typeof subscriptionStatusSchema>;

export const subscriptionSchema = z.object({
    userId: z.number(),
    status: subscriptionStatusSchema,
    startDate: z.date().nullable(),
    endDate: z.date().nullable(),
    revenueCatId: z.string().nullable(),
    lastCheck: z.date().nullable(),
});

export type Subscription = z.infer<typeof subscriptionSchema>;

// RevenueCat webhook event types
export const revenueCatEventTypeSchema = z.enum([
    'INITIAL_PURCHASE',
    'RENEWAL',
    'CANCELLATION',
    'BILLING_ISSUE',
    'PRODUCT_CHANGE',
    'EXPIRATION',
    'UNCANCELLATION',
]);

export type RevenueCatEventType = z.infer<typeof revenueCatEventTypeSchema>;

export const revenueCatWebhookSchema = z.object({
    type: revenueCatEventTypeSchema,
    app_user_id: z.coerce.string(),
    product_id: z.string().optional(),
    period_type: z.string().optional(),
    purchased_at_ms: z.number().optional(),
    expiration_at_ms: z.number().optional(),
});

export type RevenueCatWebhook = z.infer<typeof revenueCatWebhookSchema>;
