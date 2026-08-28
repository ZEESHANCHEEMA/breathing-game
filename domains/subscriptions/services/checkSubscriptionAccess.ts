import { getSubscriptionByUserId } from './getSubscriptionByUserId';
import { isSubscriptionActive } from '../config';

type CheckSubscriptionAccessArgs = { userId: number };

export async function checkSubscriptionAccess({
    userId,
}: CheckSubscriptionAccessArgs) {
    const subscription = await getSubscriptionByUserId({ userId });

    if (!subscription || 'error' in subscription) {
        return {
            hasAccess: false,
            status: 'FREE' as const,
            reason: 'No subscription found',
        };
    }

    const hasAccess = isSubscriptionActive(
        subscription.status,
        subscription.endDate,
    );

    return {
        hasAccess,
        status: subscription.status,
        startDate: subscription.startDate,
        endDate: subscription.endDate,
        reason: hasAccess ? 'Active subscription' : 'Expired or cancelled',
    };
}
