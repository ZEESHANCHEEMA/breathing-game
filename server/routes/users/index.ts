import { protectRoute, verifyPermission } from '@/domains/auth/guard';
import { Server } from '../../types';
import {
    postUsers,
    getUsers,
    getUser,
    patchUser,
    deleteUser,
} from '@/controllers';
import { setupUsersStatisticsRoutes } from './statistics';
import { setupUsersPracticesSessionsRoutes } from './practicesSessions';
import { setupUsersSummaryRoutes } from './summary';
import { setupUsersJournalEntriesRoutes } from './journalEntries';
import { setupUsersTasksRoutes } from './tasks';
import { setupUsersCreditsRoutes } from './credits';
import { setupUsersSubscriptionRoutes } from './subscription';
import { setupUsersStressCompassRoutes } from './stressCompass';
import { getCheckLockedFeatureAccess } from '@/controllers';

const PREFIX = '/users';

export function setupUsersRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            instanceWithPrefix.register(postUsers(''));

            instanceWithPrefix.register((instanceWitAuthPermission) => {
                instanceWitAuthPermission.addHook('onRequest', protectRoute);
                instanceWitAuthPermission.addHook(
                    'preHandler',
                    verifyPermission,
                );

                instanceWitAuthPermission.register(getUsers('/'));
                instanceWitAuthPermission.register(getUser(`/:id`));
                instanceWitAuthPermission.register(patchUser(`/:id`));
                instanceWitAuthPermission.register(deleteUser(`/:id`));

                setupUsersStatisticsRoutes(instanceWitAuthPermission);
                setupUsersPracticesSessionsRoutes(instanceWitAuthPermission);
                setupUsersSummaryRoutes(instanceWitAuthPermission);
                setupUsersJournalEntriesRoutes(instanceWitAuthPermission);
                setupUsersTasksRoutes(instanceWitAuthPermission);
                setupUsersCreditsRoutes(instanceWitAuthPermission);
                setupUsersSubscriptionRoutes(instanceWitAuthPermission);
                setupUsersStressCompassRoutes(instanceWitAuthPermission);

                // Check locked feature access
                instanceWitAuthPermission.register(
                    getCheckLockedFeatureAccess(`/:id/features/check-locked`),
                );
            });
        },
        { prefix: PREFIX },
    );
}
