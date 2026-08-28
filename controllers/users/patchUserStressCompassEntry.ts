import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import {
    stressCompassServices,
    stressCompassEntryUpdateSchema,
} from '@/domains/stressCompass';

const dto = {
    params: z.object({
        id: z.coerce.number(),
        entryId: z.coerce.number(),
    }),
    body: stressCompassEntryUpdateSchema,
} satisfies ReqDataSchema;

export const patchUserStressCompassEntry: Controller = (route) => {
    return (instance) => {
        instance.patch(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({
                id: req.params.id,
            });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const entry = await stressCompassServices.update({
                id: req.params.entryId,
                payload: req.body,
            });

            if (!entry || 'error' in entry) {
                if (entry && 'error' in entry) {
                    const statusCode =
                        entry.error.code === '403' ? 403 : 500;
                    return res.status(statusCode).send(entry.error);
                }
                return res.status(500).send();
            }

            return entry;
        });
    };
};


