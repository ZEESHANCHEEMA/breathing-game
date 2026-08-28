import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';
import { practicesServices } from '@/domains/practicesSessions';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z
        .object({
            practiceIds: z
                .array(z.coerce.number())
                .or(z.coerce.number().transform((val) => [val])),
            currentWeek: z.coerce.boolean(),
            timeThreshold: z.coerce.number(),
        })
        .partial(),
} satisfies ReqDataSchema;

export const getUserPracticeStreak: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({ id: req.params.id });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const streak = await practicesServices.getBestDailyStreak({
                userId: user.id,
                ...req.query,
            });

            return streak;
        });
    };
};
