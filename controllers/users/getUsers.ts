import { userServices } from '@/domains/users';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import z from 'zod';

const dto = {
    querystring: z.object({ name: z.string(), email: z.string() }).partial(),
} satisfies ReqDataSchema;

export const getUsers: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const users = await userServices.getUsers({
                filter: { ...req.query },
            });

            if ('error' in users) return res.status(500).send();

            return { users };
        });
    };
};
