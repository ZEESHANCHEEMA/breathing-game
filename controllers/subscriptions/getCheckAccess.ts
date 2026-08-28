import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { subscriptionsServices } from '@/domains/subscriptions';

const dto = {
    params: z.object({ id: z.coerce.number() }),
} satisfies ReqDataSchema;

export const getCheckAccess: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const userId = req.params.id;

            // Verify user can only check their own access unless admin
            const requestUserId = req['userId'];
            const isAdmin = req['isAdmin'];

            if (!isAdmin && requestUserId !== userId) {
                return res.status(403).send({
                    error: 'Forbidden: Cannot check access for other users',
                });
            }

            const accessCheck =
                await subscriptionsServices.checkSubscriptionAccess({
                    userId,
                });

            return accessCheck;
        });
    };
};
