import { Server } from '../../types';
import {
    getUserWithStatistics,
    patchUserStatistics,
    patchResetUserStatistics,
    patchCleanResetUserStatistics,
} from '@/controllers';

const PREFIX = '/:id/statistics';

export function setupUsersStatisticsRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            instanceWithPrefix.register(getUserWithStatistics(`/`));
            instanceWithPrefix.register(patchUserStatistics(`/`));
            instanceWithPrefix.register(patchResetUserStatistics(`/reset`));
            instanceWithPrefix.register(
                patchCleanResetUserStatistics(`/clean_reset`),
            );
        },
        { prefix: PREFIX },
    );
}
