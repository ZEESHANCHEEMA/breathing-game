import { Server } from '../../types';
import {
    getUserSummary,
    patchUserSummary,
    patchUserSummaryChallengeCheckin,
} from '@/controllers';

const PREFIX = '/:id/summary';

export function setupUsersSummaryRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            instanceWithPrefix.register(getUserSummary(`/`));
            instanceWithPrefix.register(patchUserSummary(`/`));
            instanceWithPrefix.register(
                patchUserSummaryChallengeCheckin(`/challenge_checkin`),
            );
        },
        { prefix: PREFIX },
    );
}
