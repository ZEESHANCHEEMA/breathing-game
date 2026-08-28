import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';
import { tasksServices } from '@/domains/tasks';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: z.object({ alt_ids: z.array(z.string()) }),
} satisfies ReqDataSchema;

export const deleteUserTasksByAltId: Controller = (route) => {
    return (instance) => {
        instance.delete(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({ id: req.params.id });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const result = await tasksServices.deleteManyByAltId({
                altIds: req.body.alt_ids,
            });
            if (result && 'error' in result) return res.status(500).send();

            return;
        });
    };
};
