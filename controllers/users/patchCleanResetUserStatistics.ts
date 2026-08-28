import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import { statisticsServices } from '@/domains/statistics';

const dto = {
    params: z.object({ id: z.coerce.number() }),
} satisfies ReqDataSchema;

export const patchCleanResetUserStatistics: Controller = (route) => {
    return (instance) => {
        instance.patch(route, { schema: dto }, async (req, res) => {
            const userWithStatistics = await userServices.getUserWithStatistics(
                { id: req.params.id },
            );

            if (!userWithStatistics) return res.status(404).send();
            if ('error' in userWithStatistics) return res.status(500).send();
            if (!userWithStatistics.statistics) return res.status(404).send();

            const statistics = await statisticsServices.update({
                id: userWithStatistics.statistics.id,
                payload: { resetDate: null },
            });

            if (!statistics || 'error' in statistics)
                return res.status(500).send();

            return statistics;
        });
    };
};
