import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import {
    statisticsServices,
    STATISTICS_INITIAL_PAYLOAD,
} from '@/domains/statistics';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z.object({ resetDate: z.iso.datetime() }).partial(),
} satisfies ReqDataSchema;

export const patchResetUserStatistics: Controller = (route) => {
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
                payload: {
                    empathyGamePlayCount:
                        STATISTICS_INITIAL_PAYLOAD.empathyGamePlayCount,
                    coreFeelingCounts:
                        STATISTICS_INITIAL_PAYLOAD.coreFeelingCounts,
                    energyLevelCounts:
                        STATISTICS_INITIAL_PAYLOAD.energyLevelCounts,
                    resetDate: req.query.resetDate
                        ? new Date(req.query.resetDate)
                        : new Date(),
                },
            });

            if (!statistics || 'error' in statistics)
                return res.status(500).send();

            return statistics;
        });
    };
};
