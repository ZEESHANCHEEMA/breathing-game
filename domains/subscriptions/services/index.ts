import { getSubscriptionByUserId } from './getSubscriptionByUserId';
import { updateSubscription } from './updateSubscription';
import { checkSubscriptionAccess } from './checkSubscriptionAccess';
import { hasUnlimitedAccess } from './hasUnlimitedAccess';
import { processRevenueCatWebhook } from './processRevenueCatWebhook';

export const subscriptionsServices = {
    getSubscriptionByUserId,
    updateSubscription,
    checkSubscriptionAccess,
    hasUnlimitedAccess,
    processRevenueCatWebhook,
};
