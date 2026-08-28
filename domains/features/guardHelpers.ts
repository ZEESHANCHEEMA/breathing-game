import { FastifyReply, FastifyRequest } from 'fastify';
import { verifyLockedFeatureAccess } from './guard';
import { LockedFeature } from '@/domains/credits/config';

/**
 * Helper to protect any challenge endpoint (7-day, 14-day, 28-day)
 * All challenges require subscription
 */
export function protectChallengeEndpoint(challengeType: LockedFeature) {
    return verifyLockedFeatureAccess(challengeType);
}

/**
 * Helper to protect all challenge types at once
 * Use this when an endpoint handles multiple challenge types
 */
export function protectAllChallenges() {
    return async (req: FastifyRequest, res: FastifyReply) => {
        // Check subscription access (all challenges require subscription)
        // We can use any challenge type since they all require subscription
        return verifyLockedFeatureAccess('SEVEN_DAY_CHALLENGE')(req, res);
    };
}
