import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { creditsServices } from '@/domains/credits';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z.object({
        limit: z.coerce.number().optional().default(50),
        offset: z.coerce.number().optional().default(0),
    }),
} satisfies ReqDataSchema;

export const getCreditTransactions: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const userId = req.params.id;
            const { limit, offset } = req.query;

            // Verify user can only access their own transactions unless admin
            const requestUserId = req['userId'];
            const isAdmin = req['isAdmin'];

            if (!isAdmin && requestUserId !== userId) {
                return res.status(403).send({
                    error: 'Forbidden: Cannot access other users transactions',
                });
            }

            const transactions = await creditsServices.getTransactionHistory({
                userId,
                limit,
                offset,
            });

            if ('error' in transactions)
                return res.status(500).send(transactions);

            return transactions;
        });
    };
};
