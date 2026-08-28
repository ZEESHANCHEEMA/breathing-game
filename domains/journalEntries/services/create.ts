import { db } from '@/infra/db';
import { JournalEntry, journalEntrySchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { journalEntriesTable } from '@/infra/db/schema/journalEntries';

type CreateArgs = {
    payload: Omit<JournalEntry, 'id' | 'createdAt' | 'updatedAt'>;
};
export async function create({ payload }: CreateArgs) {
    const result = await db
        .insert(journalEntriesTable)
        .values({ ...payload })
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsed = journalEntrySchema.safeParse(result[0]);
    if (parsed.error) {
        log.error(`Journal entry schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return (
        result[0] || {
            error: { code: '-1', message: 'Error creating journal entry ' },
        }
    );
}
