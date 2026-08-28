import { log } from '@/infra/logger';
import { RevenueCatWebhook } from '../entity';
import { updateSubscription } from './updateSubscription';
import { userServices } from '@/domains/users';

export async function processRevenueCatWebhook(webhook: RevenueCatWebhook) {
    const { type, app_user_id, expiration_at_ms, purchased_at_ms, product_id } =
        webhook;

    // Find user by revenueCatId, email, or numeric ID
    const user = await userServices.findUserByIdentifier({
        identifier: app_user_id,
    });

    if (!user || 'error' in user) {
        log.error(
            `User not found for RevenueCat app_user_id: ${app_user_id}. Error: ${
                user && 'error' in user ? user.error.message : 'User not found'
            }`,
        );
        return {
            error: {
                code: '-1',
                message: `User not found for identifier: ${app_user_id}`,
            },
        };
    }

    const userId = user.id;

    try {
        switch (type) {
            case 'INITIAL_PURCHASE':
            case 'RENEWAL':
            case 'UNCANCELLATION': {
                const startDate = purchased_at_ms
                    ? new Date(purchased_at_ms)
                    : new Date();
                const endDate = expiration_at_ms
                    ? new Date(expiration_at_ms)
                    : null;

                // Determine if monthly or yearly based on product_id or period_type
                const isYearly = product_id?.includes('yearly');
                const status = isYearly ? 'PREMIUM_YEARLY' : 'PREMIUM_MONTHLY';

                // Update subscription and store revenueCatId if not already set
                // Store revenueCatId if not already set (for future webhook lookups)
                await updateSubscription({
                    userId,
                    status,
                    startDate,
                    endDate,
                    revenueCatId: user.revenueCatId || app_user_id,
                });

                log.info(`Subscription ${type} processed for user ${userId}`);
                break;
            }

            case 'CANCELLATION':
            case 'EXPIRATION': {
                const endDate = expiration_at_ms
                    ? new Date(expiration_at_ms)
                    : new Date();

                await updateSubscription({
                    userId,
                    status: 'CANCELLED',
                    endDate,
                });

                log.info(`Subscription ${type} processed for user ${userId}`);
                break;
            }

            case 'BILLING_ISSUE': {
                log.warn(`Billing issue for user ${userId}`);
                // You might want to send a notification to the user
                break;
            }

            case 'PRODUCT_CHANGE': {
                // Handle product change (e.g., monthly to yearly)
                const startDate = purchased_at_ms
                    ? new Date(purchased_at_ms)
                    : new Date();
                const endDate = expiration_at_ms
                    ? new Date(expiration_at_ms)
                    : null;

                const isYearly = product_id?.includes('yearly');
                const status = isYearly ? 'PREMIUM_YEARLY' : 'PREMIUM_MONTHLY';

                // Store revenueCatId if not already set
                await updateSubscription({
                    userId,
                    status,
                    startDate,
                    endDate,
                    revenueCatId: user.revenueCatId || app_user_id,
                });

                log.info(`Product change processed for user ${userId}`);
                break;
            }

            default:
                log.warn(`Unhandled webhook event type: ${type}`);
        }

        return { success: true };
    } catch (error) {
        log.error(`Error processing RevenueCat webhook: ${error}`);
        return {
            error: { code: '-1', message: 'Failed to process webhook' },
        };
    }
}
