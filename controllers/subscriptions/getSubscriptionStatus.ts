import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { subscriptionsServices } from '@/domains/subscriptions';

const dto = {
    params: z.object({ id: z.coerce.number() }),
} satisfies ReqDataSchema;

export const getSubscriptionStatus: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const userId = req.params.id;

            // Verify user can only access their own subscription unless admin
            const requestUserId = req['userId'];
            const isAdmin = req['isAdmin'];

            if (!isAdmin && requestUserId !== userId) {
                return res.status(403).send({
                    error: 'Forbidden: Cannot access other users subscription',
                });
            }

            const subscription =
                await subscriptionsServices.getSubscriptionByUserId({
                    userId,
                });

            if (!subscription) return res.status(404).send();
            if ('error' in subscription)
                return res.status(500).send(subscription);

            return subscription;
        });
    };
};
