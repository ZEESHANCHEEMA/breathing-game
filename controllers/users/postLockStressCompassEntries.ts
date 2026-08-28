import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import { stressCompassServices } from '@/domains/stressCompass';
import { CHALLENGE_DURATION_DAYS } from '@/domains/stressCompass/categories';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: z.object({
        day: z.number().min(1).max(CHALLENGE_DURATION_DAYS),
    }),
} satisfies ReqDataSchema;

export const postLockStressCompassEntries: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({
                id: req.params.id,
            });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const result = await stressCompassServices.lockEntriesForDay({
                userId: user.id,
                day: req.body.day,
            });

            if ('error' in result) return res.status(500).send();

            return {
                message: `Entries for days 1-${req.body.day} have been locked until Day 29`,
                lockedCount: result.length,
            };
        });
    };
};


