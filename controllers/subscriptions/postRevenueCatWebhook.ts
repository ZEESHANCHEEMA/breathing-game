import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import {
    subscriptionsServices,
    revenueCatWebhookSchema,
} from '@/domains/subscriptions';
import { log } from '@/infra/logger';

const dto = {
    body: revenueCatWebhookSchema,
} satisfies ReqDataSchema;

export const postRevenueCatWebhook: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            // TODO: In production, verify webhook signature from RevenueCat
            // to ensure the request is authentic

            const webhook = req.body;

            log.info(
                `Received RevenueCat webhook: ${webhook.type} for user ${webhook.app_user_id}`,
            );

            const result =
                await subscriptionsServices.processRevenueCatWebhook(webhook);

            if (result && 'error' in result) {
                log.error(
                    `Failed to process webhook: ${result.error?.message ?? 'Unknown error'}`,
                );
                return res.status(500).send(result);
            }

            return {
                success: true,
                message: 'Webhook processed successfully',
            };
        });
    };
};
