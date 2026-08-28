import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import {
    stressCompassServices,
    stressCompassEntryCreateSchema,
    STRESS_COMPASS_CATEGORIES,
} from '@/domains/stressCompass';
import { CHALLENGE_DURATION_DAYS } from '@/domains/stressCompass/categories';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: stressCompassEntryCreateSchema,
} satisfies ReqDataSchema;

export const postUserStressCompassEntry: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({
                id: req.params.id,
            });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            // Validate day is within range
            if (req.body.day < 1 || req.body.day > CHALLENGE_DURATION_DAYS) {
                return res.status(400).send({
                    error: `Day must be between 1 and ${CHALLENGE_DURATION_DAYS}`,
                });
            }

            // Validate category
            if (
                !STRESS_COMPASS_CATEGORIES.includes(
                    req.body.category as any,
                )
            ) {
                return res.status(400).send({
                    error: 'Invalid category',
                });
            }

            const entry = await stressCompassServices.create({
                payload: { ...req.body, userId: user.id },
            });

            if (!entry || 'error' in entry) {
                if (entry && 'error' in entry) {
                    return res.status(500).send(entry.error);
                }
                return res.status(500).send();
            }

            return entry;
        });
    };
};


