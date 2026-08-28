import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { userServices } from '@/domains/users';
import { journalEntriesServices } from '@/domains/journalEntries';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z
        .object({
            minDate: z.iso.datetime(),
            maxDate: z.iso.datetime(),
            type: z.string(),
        })
        .partial(),
} satisfies ReqDataSchema;

export const getUserJournalEntries: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({ id: req.params.id });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const entries = await journalEntriesServices.get({
                filter: { ...req.query, userId: user.id },
            });
            if ('error' in entries) return res.status(500).send();

            return entries;
        });
    };
};
