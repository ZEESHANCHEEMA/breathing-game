import { subscriptionsServices } from '@/domains/subscriptions';
import { LOCKED_FEATURES, LockedFeature } from '@/domains/credits/config';

type CheckLockedFeatureAccessArgs = {
    userId: number;
    feature: LockedFeature;
};

export async function checkLockedFeatureAccess({
    userId,
    feature,
}: CheckLockedFeatureAccessArgs) {
    // Check if feature is in locked list
    if (!LOCKED_FEATURES.includes(feature)) {
        return {
            hasAccess: true,
            reason: 'Feature is not locked',
        };
    }

    // Check if user has active subscription (unlimited access)
    const hasSubscription = await subscriptionsServices.hasUnlimitedAccess({
        userId,
    });

    if (hasSubscription) {
        return {
            hasAccess: true,
            accessType: 'SUBSCRIPTION',
            reason: 'User has active subscription',
        };
    }

    // Locked features require subscription - no credit option
    return {
        hasAccess: false,
        accessType: 'LOCKED',
        reason: 'This feature requires a subscription',
        requiredAction: 'SUBSCRIBE',
    };
}
