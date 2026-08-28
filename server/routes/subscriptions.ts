import { Server } from '../types';
import { postRevenueCatWebhook } from '@/controllers';

const PREFIX = '/subscriptions';

export function setupSubscriptionsRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            // Public webhook endpoint (no auth required)
            instanceWithPrefix.register(postRevenueCatWebhook(`/webhook`));
        },
        { prefix: PREFIX },
    );
}
