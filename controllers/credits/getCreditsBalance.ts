import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { creditsServices } from '@/domains/credits';

const dto = {
    params: z.object({ id: z.coerce.number() }),
} satisfies ReqDataSchema;

export const getCreditsBalance: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const userId = req.params.id;

            // Verify user can only access their own credits unless admin
            const requestUserId = req['userId'];
            const isAdmin = req['isAdmin'];

            if (!isAdmin && requestUserId !== userId) {
                return res.status(403).send({
                    error: 'Forbidden: Cannot access other users credits',
                });
            }

            const balance = await creditsServices.getBalance({ userId });

            if ('error' in balance) return res.status(500).send(balance);

            return balance;
        });
    };
};
