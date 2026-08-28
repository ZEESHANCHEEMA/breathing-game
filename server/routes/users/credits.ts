import { Server } from '../../types';
import {
    getCreditsBalance,
    getCreditTransactions,
    postPurchaseCredits,
    postCheckFeatureAccess,
    postUseFeature,
} from '@/controllers';

const PREFIX = '/:id/credits';

export function setupUsersCreditsRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            instanceWithPrefix.register(getCreditsBalance(`/balance`));
            instanceWithPrefix.register(getCreditTransactions(`/transactions`));
            instanceWithPrefix.register(postPurchaseCredits(`/purchase`));
            instanceWithPrefix.register(
                postCheckFeatureAccess(`/check-access`),
            );
            instanceWithPrefix.register(postUseFeature(`/use-feature`));
        },
        { prefix: PREFIX },
    );
}
