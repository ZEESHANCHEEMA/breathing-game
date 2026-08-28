import { Server } from '../../types';
import {
    postUserStressCompassEntry,
    patchUserStressCompassEntry,
    upsertUserStressCompassEntry,
    getUserStressCompassEntries,
    getUserStressCompassDay,
    getUserStressCompassReveal,
    postLockStressCompassEntries,
} from '@/controllers';
import { verifyLockedFeatureAccess } from '@/domains/features/guard';

const PREFIX = '/:id/stress_compass';

export function setupUsersStressCompassRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            // Protect all stress compass routes with TWENTY_EIGHT_DAY_CHALLENGE
            instanceWithPrefix.addHook(
                'preHandler',
                verifyLockedFeatureAccess('TWENTY_EIGHT_DAY_CHALLENGE'),
            );

            // Upsert entry (create or update) - main endpoint for daily flow
            instanceWithPrefix.register(
                upsertUserStressCompassEntry(`/entries`),
            );

            // Get entries with filters
            instanceWithPrefix.register(
                getUserStressCompassEntries(`/entries`),
            );

            // Get entries for a specific day
            instanceWithPrefix.register(
                getUserStressCompassDay(`/days/:day`),
            );

            // Day-29 reveal dashboard
            instanceWithPrefix.register(
                getUserStressCompassReveal(`/reveal`),
            );

            // Lock entries (typically called after completing all 10 categories for a day)
            instanceWithPrefix.register(
                postLockStressCompassEntries(`/lock`),
            );

            // Create entry (alternative to upsert)
            instanceWithPrefix.register(
                postUserStressCompassEntry(`/entries/create`),
            );

            // Update entry by ID
            instanceWithPrefix.register(
                patchUserStressCompassEntry(`/entries/:entryId`),
            );
        },
        { prefix: PREFIX },
    );
}


