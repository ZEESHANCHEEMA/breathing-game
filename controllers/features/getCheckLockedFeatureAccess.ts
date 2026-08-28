import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import { featuresServices, LockedFeature } from '@/domains/features';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    querystring: z.object({
        feature: z.enum([
            'SEVEN_DAY_CHALLENGE',
            'FOURTEEN_DAY_CHALLENGE',
            'TWENTY_EIGHT_DAY_CHALLENGE',
            'AI_REFLECTIONS',
            'SLEEP_AUDIOS',
            'COMMUNITY_FEATURES',
        ]),
    }),
} satisfies ReqDataSchema;

export const getCheckLockedFeatureAccess: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const userId = req.params.id;
            const { feature } = req.query;

            // Verify user can only check their own access unless admin
            const requestUserId = req['userId'];
            const isAdmin = req['isAdmin'];

            if (!isAdmin && requestUserId !== userId) {
                return res.status(403).send({
                    error: 'Forbidden: Cannot check access for other users',
                });
            }

            const accessCheck = await featuresServices.checkLockedFeatureAccess(
                {
                    userId,
                    feature: feature as LockedFeature,
                },
            );

            return accessCheck;
        });
    };
};
