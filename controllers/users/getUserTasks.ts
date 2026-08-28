import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';
import { tasksServices } from '@/domains/tasks';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z
        .object({
            minScheduledDate: z.iso.datetime(),
            maxScheduledDate: z.iso.datetime(),
        })
        .partial(),
} satisfies ReqDataSchema;

export const getUserTasks: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({ id: req.params.id });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const tasks = await tasksServices.get({
                filter: { ...req.query, userId: user.id },
            });
            if ('error' in tasks) return res.status(500).send();

            return tasks;
        });
    };
};
