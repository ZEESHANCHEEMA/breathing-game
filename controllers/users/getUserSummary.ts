import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';

const dto = {
    params: z.object({ id: z.coerce.number() }),
} satisfies ReqDataSchema;

export const getUserSummary: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const userWithSummary = await userServices.getUserWithSummary({
                id: req.params.id,
            });

            if (!userWithSummary) return res.status(404).send();
            if ('error' in userWithSummary) return res.status(500).send();

            return userWithSummary.summaries;
        });
    };
};
