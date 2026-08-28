import { Server } from '../../types';
import {
    getSubscriptionStatus,
    postSyncSubscription,
    getCheckAccess,
} from '@/controllers';

const PREFIX = '/:id/subscription';

export function setupUsersSubscriptionRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            instanceWithPrefix.register(getSubscriptionStatus(`/`));
            instanceWithPrefix.register(postSyncSubscription(`/sync`));
            instanceWithPrefix.register(getCheckAccess(`/check-access`));
        },
        { prefix: PREFIX },
    );
}
