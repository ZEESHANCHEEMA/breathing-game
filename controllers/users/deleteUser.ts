import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';

const dto = {
    params: z.object({ id: z.coerce.number() }),
} satisfies ReqDataSchema;

export const deleteUser: Controller = (route) => {
    return (instance) => {
        instance.delete(route, { schema: dto }, async (req, res) => {
            const user = await userServices.deleteUser({ id: req.params.id });

            if (user?.error) return res.status(500).send();
            if (user === null) return res.status(404).send();

            return;
        });
    };
};
