import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import { taskSchema, tasksServices } from '@/domains/tasks';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: taskSchema
        .omit({
            id: true,
            createdAt: true,
            updatedAt: true,
            userId: true,
            scheduledTo: true,
        })
        .extend({
            scheduledTo: z.iso.datetime().transform((date) => new Date(date)),
        }),
} satisfies ReqDataSchema;

export const postUserTask: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({
                id: req.params.id,
            });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const entry = await tasksServices.create({
                payload: { ...req.body, userId: user.id },
            });

            if (!entry || 'error' in entry) return res.status(500).send();

            return entry;
        });
    };
};
