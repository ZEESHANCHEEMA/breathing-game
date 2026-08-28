import z from 'zod';
import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import {
    creditsServices,
    packageTypeSchema,
    CREDIT_PACKAGES,
} from '@/domains/credits';

const dto = {
    params: z.object({ id: z.coerce.number() }),
    body: z.object({
        packageType: packageTypeSchema.exclude(['SUBSCRIPTION_BONUS']),
        transactionId: z.string().optional(), // For purchase verification
        metadata: z.record(z.string(), z.any()).optional(),
    }),
} satisfies ReqDataSchema;

export const postPurchaseCredits: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const userId = req.params.id;
            const { packageType, transactionId, metadata = {} } = req.body;

            // Verify user can only purchase for themselves unless admin
            const requestUserId = req['userId'];
            const isAdmin = req['isAdmin'];

            if (!isAdmin && requestUserId !== userId) {
                return res.status(403).send({
                    error: 'Forbidden: Cannot purchase credits for other users',
                });
            }

            // Get credit amount from package
            const packageInfo = CREDIT_PACKAGES[packageType];
            if (!packageInfo) {
                return res.status(400).send({
                    error: 'Invalid package type',
                });
            }

            // TODO: In production, verify the purchase with Apple/Google Play Store
            // For now, we'll just add the credits

            const result = await creditsServices.addCredits({
                userId,
                amount: packageInfo.credits,
                packageType,
                metadata: {
                    ...metadata,
                    transactionId,
                    price: packageInfo.price,
                    description: `Purchased ${packageType}`,
                },
            });

            if ('error' in result) return res.status(500).send(result);

            return result;
        });
    };
};
