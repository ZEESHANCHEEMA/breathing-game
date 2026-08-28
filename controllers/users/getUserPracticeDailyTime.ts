import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';
import { practicesServices } from '@/domains/practicesSessions';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z.object({
        days: z.coerce.number(),
        reset: z.coerce.boolean().optional(),
    }),
} satisfies ReqDataSchema;

export const getUserPracticeDailyTime: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({ id: req.params.id });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const dailyTimes = await practicesServices.getDailyTime({
                userId: user.id,
                days: req.query.days,
                reset: req.query.reset,
            });
            if ('error' in dailyTimes) return res.status(500).send();

            return dailyTimes;
        });
    };
};
