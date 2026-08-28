import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';
import { creditsServices } from '@/domains/credits';
import { subscriptionsServices } from '@/domains/subscriptions';
import { log } from '@/infra/logger';

const dto = {
    params: z.object({ id: z.coerce.number() }),
} satisfies ReqDataSchema;

export const getUser: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({ id: req.params.id });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            // Fetch credits balance
            const creditsBalance = await creditsServices.getBalance({
                userId: user.id,
            });

            // Fetch subscription status
            const subscription = await subscriptionsServices.getSubscriptionByUserId({
                userId: user.id,
            });

            const response = {
                ...user,
                credits: creditsBalance && 'error' in creditsBalance
                    ? null
                    : creditsBalance,
                subscription: subscription && 'error' in subscription
                    ? null
                    : subscription,
            };

            log.info({
                endpoint: `GET /users/${user.id}`,
                response: JSON.stringify(response),
            });

            return response;
        });
    };
};
