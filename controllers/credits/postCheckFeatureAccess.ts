import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { creditsServices, featureTypeSchema } from '@/domains/credits';
import { subscriptionsServices } from '@/domains/subscriptions';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: z.object({
        featureType: featureTypeSchema,
    }),
} satisfies ReqDataSchema;

export const postCheckFeatureAccess: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const userId = req.params.id;
            const { featureType } = req.body;

            // Verify user can only check their own access unless admin
            const requestUserId = req['userId'];
            const isAdmin = req['isAdmin'];

            if (!isAdmin && requestUserId !== userId) {
                return res.status(403).send({
                    error: 'Forbidden: Cannot check access for other users',
                });
            }

            // Check if user has active subscription (unlimited access)
            const hasSubscription =
                await subscriptionsServices.hasUnlimitedAccess({ userId });

            if (hasSubscription) {
                return {
                    hasAccess: true,
                    accessType: 'SUBSCRIPTION',
                    balance: null,
                    cost: 0,
                };
            }

            // Check if user can afford with credits
            const affordCheck = await creditsServices.canAffordFeature({
                userId,
                featureType,
            });

            return {
                hasAccess: affordCheck.canAfford,
                accessType: 'CREDITS',
                balance: affordCheck.balance,
                cost: affordCheck.cost,
                shortfall: affordCheck.shortfall || 0,
            };
        });
    };
};
