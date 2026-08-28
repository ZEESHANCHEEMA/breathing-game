import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import { stressCompassServices } from '@/domains/stressCompass';
import { CHALLENGE_DURATION_DAYS } from '@/domains/stressCompass/categories';

const dto = {
    params: z.object({
        id: z.coerce.number(),
        day: z.coerce.number().min(1).max(CHALLENGE_DURATION_DAYS),
    }),
    querystring: z
        .object({
            includeLocked: z.coerce.boolean().optional(),
        })
        .partial(),
} satisfies ReqDataSchema;

export const getUserStressCompassDay: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({
                id: req.params.id,
            });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const entries = await stressCompassServices.getByDay({
                userId: user.id,
                day: req.params.day,
                includeLocked: req.query.includeLocked || false,
            });

            if ('error' in entries) return res.status(500).send();

            return entries;
        });
    };
};


