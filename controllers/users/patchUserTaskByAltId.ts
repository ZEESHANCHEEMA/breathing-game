import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import { taskSchema, tasksServices } from '@/domains/tasks';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z.object({ alt_id: z.string() }),
    body: taskSchema.pick({ text: true, checked: true }).partial(),
} satisfies ReqDataSchema;

export const patchUserTaskByAltId: Controller = (route) => {
    return (instance) => {
        instance.patch(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({ id: req.params.id });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const entry = await tasksServices.updateByAltId({
                altId: req.query.alt_id,
                payload: { ...req.body },
            });

            if (!entry || 'error' in entry) return res.status(500).send();

            return entry;
        });
    };
};
