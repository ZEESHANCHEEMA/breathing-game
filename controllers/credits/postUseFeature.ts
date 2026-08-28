import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { creditsServices, featureTypeSchema } from '@/domains/credits';
import { subscriptionsServices } from '@/domains/subscriptions';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: z.object({
        featureType: featureTypeSchema,
        metadata: z.record(z.string(), z.any()).optional(),
    }),
} satisfies ReqDataSchema;

export const postUseFeature: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const userId = req.params.id;
            const { featureType, metadata = {} } = req.body;

            // Verify user can only use features for themselves unless admin
            const requestUserId = req['userId'];
            const isAdmin = req['isAdmin'];

            if (!isAdmin && requestUserId !== userId) {
                return res.status(403).send({
                    error: 'Forbidden: Cannot use features for other users',
                });
            }

            // Check if user has active subscription (unlimited access)
            const hasSubscription =
                await subscriptionsServices.hasUnlimitedAccess({ userId });

            if (hasSubscription) {
                // User has subscription, no need to deduct credits
                return {
                    success: true,
                    accessType: 'SUBSCRIPTION',
                    creditsDeducted: 0,
                    balance: null,
                };
            }

            // Deduct credits
            const result = await creditsServices.deductCredits({
                userId,
                featureType,
                metadata,
            });

            if ('error' in result) {
                if (
                    result.error?.code === 'INSUFFICIENT_CREDITS' &&
                    'balance' in result &&
                    'required' in result &&
                    'shortfall' in result
                ) {
                    return res.status(402).send({
                        error: 'Insufficient credits',
                        balance: result.balance,
                        required: result.required,
                        shortfall: result.shortfall,
                    });
                }
                return res.status(500).send(result);
            }

            return {
                success: true,
                accessType: 'CREDITS',
                creditsDeducted: result.amountDeducted,
                balance: result.balance,
                previousBalance: result.previousBalance,
            };
        });
    };
};
