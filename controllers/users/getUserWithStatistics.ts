import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';

const dto = {
    params: z.object({ id: z.coerce.number() }),
} satisfies ReqDataSchema;

export const getUserWithStatistics: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const userWithStatistics = await userServices.getUserWithStatistics(
                { id: req.params.id },
            );

            if (!userWithStatistics) return res.status(404).send();
            if ('error' in userWithStatistics) return res.status(500).send();

            return userWithStatistics;
        });
    };
};
