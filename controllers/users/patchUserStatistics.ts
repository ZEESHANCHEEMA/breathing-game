import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import { statisticsSchema, statisticsServices } from '@/domains/statistics';

const dto = {
    params: z.object({
        id: z.coerce.number(),
    }),
    body: statisticsSchema
        .omit({ id: true, createdAt: true, updatedAt: true })
        .partial(),
} satisfies ReqDataSchema;

export const patchUserStatistics: Controller = (route) => {
    return (instance) => {
        instance.patch(route, { schema: dto }, async (req, res) => {
            const userWithStatistics = await userServices.getUserWithStatistics(
                {
                    id: req.params.id,
                },
            );

            if (!userWithStatistics) return res.status(404).send();
            if ('error' in userWithStatistics) return res.status(500).send();
            if (!userWithStatistics.statistics) return res.status(404).send();

            const statistics = await statisticsServices.update({
                id: userWithStatistics.statistics.id,
                payload: req.body,
            });

            if (!statistics || 'error' in statistics)
                return res.status(500).send();

            return statistics;
        });
    };
};
