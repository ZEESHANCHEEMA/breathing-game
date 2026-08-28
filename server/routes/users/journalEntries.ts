import { Server } from '../../types';
import { getUserJournalEntries, postUserJournalEntry } from '@/controllers';

const PREFIX = '/:id/journal_entries';

export function setupUsersJournalEntriesRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            instanceWithPrefix.register(postUserJournalEntry(`/`));
            instanceWithPrefix.register(getUserJournalEntries(`/`));
        },
        { prefix: PREFIX },
    );
}
