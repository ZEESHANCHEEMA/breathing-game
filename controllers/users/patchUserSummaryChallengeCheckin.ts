import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import { summarySchema, summariesServices } from '@/domains/summaries';

const dto = {
    params: z.object({
        id: z.coerce.number(),
    }),
    body: summarySchema.shape.challenge_checkin.partial(),
} satisfies ReqDataSchema;

export const patchUserSummaryChallengeCheckin: Controller = (route) => {
    return (instance) => {
        instance.patch(route, { schema: dto }, async (req, res) => {
            const userWithSummary = await userServices.getUserWithSummary({
                id: req.params.id,
            });

            if (!userWithSummary) return res.status(404).send();
            if ('error' in userWithSummary) return res.status(500).send();
            if (!userWithSummary.summaries) return res.status(404).send();

            if (Object.keys(req.body).length === 0)
                return userWithSummary.summaries;

            const summary = await summariesServices.update({
                id: userWithSummary.summaries.id,
                payload: {
                    challenge_checkin: {
                        ...userWithSummary.summaries.challenge_checkin,
                        ...req.body,
                    },
                },
            });

            if (!summary || 'error' in summary) return res.status(500).send();

            return summary;
        });
    };
};
