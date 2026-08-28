import { FastifyReply, FastifyRequest } from 'fastify';
import { featuresServices } from './services';
import { LockedFeature } from '@/domains/credits/config';
import { subscriptionsServices } from '@/domains/subscriptions';
import { creditsServices, FeatureType } from '@/domains/credits';
import { log } from '@/infra/logger';

/**
 * Middleware to verify user has access to a locked feature
 * Returns 402 (Payment Required) if user doesn't have subscription
 */
export function verifyLockedFeatureAccess(feature: LockedFeature) {
    return async (req: FastifyRequest, res: FastifyReply) => {
        const userId = req['userId'];
        const isAdmin = req['isAdmin'];

        // Admins have access to everything
        if (isAdmin) {
            return;
        }

        if (!userId || userId === -1) {
            res.status(401).send({
                error: 'Unauthorized: User not authenticated',
            });
            return;
        }

        const accessCheck = await featuresServices.checkLockedFeatureAccess({
            userId,
            feature,
        });

        if (!accessCheck.hasAccess) {
            res.status(402).send({
                error: 'Payment Required',
                message: accessCheck.reason,
                requiredAction: accessCheck.requiredAction,
                feature,
            });
            return;
        }
    };
}

/**
 * Middleware to verify user has subscription (for premium-only features)
 */
export async function verifySubscriptionAccess(
    req: FastifyRequest,
    res: FastifyReply,
) {
    const userId = req['userId'];
    const isAdmin = req['isAdmin'];

    // Admins have access to everything
    if (isAdmin) {
        return;
    }

    if (!userId || userId === -1) {
        res.status(401).send({
            error: 'Unauthorized: User not authenticated',
        });
        return;
    }

    const hasSubscription = await subscriptionsServices.hasUnlimitedAccess({
        userId,
    });

    if (!hasSubscription) {
        res.status(402).send({
            error: 'Payment Required',
            message: 'This feature requires a subscription',
            requiredAction: 'SUBSCRIBE',
        });
        return;
    }
}

/**
 * Middleware to verify and deduct credits for credit-based features
 * Automatically checks subscription first, then credits
 * Deducts credits if user has no subscription
 */
export function verifyCreditFeatureAccess(
    featureType: FeatureType,
    options?: { autoDeduct?: boolean },
) {
    const { autoDeduct = true } = options || {};

    return async (req: FastifyRequest, res: FastifyReply) => {
        const userId = req['userId'];
        const isAdmin = req['isAdmin'];

        // Admins have access to everything
        if (isAdmin) {
            return;
        }

        if (!userId || userId === -1) {
            res.status(401).send({
                error: 'Unauthorized: User not authenticated',
            });
            return;
        }

        // Check if user has active subscription (unlimited access)
        const hasSubscription = await subscriptionsServices.hasUnlimitedAccess({
            userId,
        });

        if (hasSubscription) {
            // User has subscription, no need to check or deduct credits
            return;
        }

        // Check if user can afford the feature
        const affordCheck = await creditsServices.canAffordFeature({
            userId,
            featureType,
        });

        if (!affordCheck.canAfford) {
            res.status(402).send({
                error: 'Insufficient credits',
                message: `This feature costs ${affordCheck.cost} credits`,
                balance: affordCheck.balance,
                required: affordCheck.cost,
                shortfall: affordCheck.shortfall,
                requiredAction: 'PURCHASE_CREDITS',
            });
            return;
        }

        // Auto-deduct credits if enabled
        if (autoDeduct) {
            const deductResult = await creditsServices.deductCredits({
                userId,
                featureType,
                metadata: {
                    description: `Auto-deducted for ${featureType}`,
                    endpoint: req.url,
                    method: req.method,
                },
            });

            if ('error' in deductResult) {
                log.error(
                    `Failed to deduct credits for user ${userId}: ${deductResult.error?.message ?? 'Unknown error'}`,
                );
                // Don't block the request, but log the error
                // Credits were already verified, so this is a rare edge case
            } else {
                // Store deduction info in request for logging/response
                req['creditsDeducted'] = deductResult.amountDeducted;
                req['newBalance'] = deductResult.balance;
            }
        }
    };
}
