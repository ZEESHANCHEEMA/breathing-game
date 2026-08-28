import { Server } from '../../types';
import {
    postUserPracticeSession,
    getUserPracticesSessions,
    getUserPracticeDailyTime,
    getUserPracticesSessionsGroups,
    getUserPracticeStreak,
    getUserPracticesTimes,
} from '@/controllers';
import { verifyCreditFeatureAccess } from '@/domains/features/guard';

const PREFIX = '/:id/practices_sessions';

export function setupUsersPracticesSessionsRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            // Breathing exercises require credits (or subscription)
            // Only apply to POST (creating sessions), not GET (reading)
            instanceWithPrefix.register((instanceForPost) => {
                instanceForPost.addHook(
                    'preHandler',
                    verifyCreditFeatureAccess('BREATHING_EXERCISE', {
                        autoDeduct: true,
                    }),
                );
                instanceForPost.register(postUserPracticeSession(`/`));
            });

            // GET routes don't require credits (just viewing)
            instanceWithPrefix.register(getUserPracticesSessions(`/`));
            instanceWithPrefix.register(
                getUserPracticeDailyTime(`/daily_time`),
            );
            instanceWithPrefix.register(
                getUserPracticesSessionsGroups(`/groups`),
            );
            instanceWithPrefix.register(getUserPracticeStreak(`/streak`));
            instanceWithPrefix.register(getUserPracticesTimes(`/total_time`));
        },
        { prefix: PREFIX },
    );
}
