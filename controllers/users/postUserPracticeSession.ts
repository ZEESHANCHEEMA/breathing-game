import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import {
    practiceSessionSchema,
    practicesServices,
} from '@/domains/practicesSessions';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: practiceSessionSchema.omit({
        id: true,
        createdAt: true,
        updatedAt: true,
        userId: true,
    }),
} satisfies ReqDataSchema;

export const postUserPracticeSession: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({
                id: req.params.id,
            });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const session = await practicesServices.create({
                payload: { ...req.body, userId: user.id },
            });

            if (!session || 'error' in session) return res.status(500).send();

            return session;
        });
    };
};
