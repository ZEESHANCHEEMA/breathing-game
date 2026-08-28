import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import { stressCompassServices } from '@/domains/stressCompass';
import { CHALLENGE_DURATION_DAYS } from '@/domains/stressCompass/categories';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z
        .object({
            day: z.coerce.number().min(1).max(CHALLENGE_DURATION_DAYS),
            category: z.string(),
            includeLocked: z.coerce.boolean().optional(),
        })
        .partial(),
} satisfies ReqDataSchema;

export const getUserStressCompassEntries: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({
                id: req.params.id,
            });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const entries = await stressCompassServices.get({
                filter: {
                    userId: user.id,
                    day: req.query.day,
                    category: req.query.category,
                    includeLocked: req.query.includeLocked || false,
                },
            });

            if ('error' in entries) return res.status(500).send();

            return entries;
        });
    };
};


