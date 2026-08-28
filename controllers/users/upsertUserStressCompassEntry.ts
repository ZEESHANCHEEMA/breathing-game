import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import {
    stressCompassServices,
    STRESS_COMPASS_CATEGORIES,
} from '@/domains/stressCompass';
import { CHALLENGE_DURATION_DAYS } from '@/domains/stressCompass/categories';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: z.object({
        day: z.number().min(1).max(CHALLENGE_DURATION_DAYS),
        category: z.enum(STRESS_COMPASS_CATEGORIES as [string, ...string[]]),
        whatGaveEnergy: z.string().optional(),
        whatSappedEnergy: z.string().optional(),
        whatDidYouLearn: z.string().optional(),
        energyRating: z.number().min(1).max(10).optional(),
    }),
} satisfies ReqDataSchema;

export const upsertUserStressCompassEntry: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({
                id: req.params.id,
            });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const entry = await stressCompassServices.upsertByDayAndCategory({
                userId: user.id,
                day: req.body.day,
                category: req.body.category,
                payload: {
                    whatGaveEnergy: req.body.whatGaveEnergy,
                    whatSappedEnergy: req.body.whatSappedEnergy,
                    whatDidYouLearn: req.body.whatDidYouLearn,
                    energyRating: req.body.energyRating,
                },
            });

            if (!entry || 'error' in entry) {
                if (entry && 'error' in entry) {
                    const statusCode =
                        entry.error.code === '403' ? 403 : 500;
                    return res.status(statusCode).send(entry.error);
                }
                return res.status(500).send();
            }

            return entry;
        });
    };
};


