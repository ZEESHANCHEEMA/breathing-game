// Subscription pricing
export const SUBSCRIPTION_PRICING = {
    MONTHLY: {
        price: 9.99,
        productId: 'phobik_premium_monthly',
    },
    YEARLY: {
        price: 59.99,
        productId: 'phobik_premium_yearly',
    },
};

// Helper function to check if subscription is active
export function isSubscriptionActive(
    status: string,
    endDate: Date | null,
): boolean {
    if (status === 'FREE' || status === 'CANCELLED') {
        return false;
    }

    if (endDate && new Date() > endDate) {
        return false;
    }

    return true;
}

// Helper function to check if user has unlimited access
export function hasUnlimitedAccess(
    status: string,
    endDate: Date | null,
): boolean {
    return isSubscriptionActive(status, endDate);
}
