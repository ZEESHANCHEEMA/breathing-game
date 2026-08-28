import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import {
    subscriptionsServices,
    subscriptionStatusSchema,
} from '@/domains/subscriptions';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: z.object({
        status: subscriptionStatusSchema,
        startDate: z.coerce.date().optional(),
        endDate: z.coerce.date().optional(),
        revenueCatId: z.string().optional(),
    }),
} satisfies ReqDataSchema;

export const postSyncSubscription: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const userId = req.params.id;
            const { status, startDate, endDate, revenueCatId } = req.body;

            // Verify user can only sync their own subscription unless admin
            const requestUserId = req['userId'];
            const isAdmin = req['isAdmin'];

            if (!isAdmin && requestUserId !== userId) {
                return res.status(403).send({
                    error: 'Forbidden: Cannot sync subscription for other users',
                });
            }

            const result = await subscriptionsServices.updateSubscription({
                userId,
                status,
                startDate: startDate || undefined,
                endDate: endDate || undefined,
                revenueCatId: revenueCatId || undefined,
            });

            if (!result) return res.status(404).send();
            if ('error' in result) return res.status(500).send(result);

            return {
                success: true,
                subscription: result,
            };
        });
    };
};
