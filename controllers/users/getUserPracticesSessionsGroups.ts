import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';
import { practicesServices } from '@/domains/practicesSessions';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z
        .object({
            minDate: z.iso.datetime(),
            maxDate: z.iso.datetime(),
            reset: z.coerce.boolean(),
        })
        .partial(),
} satisfies ReqDataSchema;

export const getUserPracticesSessionsGroups: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({ id: req.params.id });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const groups = await practicesServices.getPracticesGroups({
                ...req.query,
                userId: user.id,
            });

            return groups;
        });
    };
};
