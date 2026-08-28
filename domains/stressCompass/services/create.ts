import { db } from '@/infra/db';
import {
    StressCompassEntry,
    stressCompassEntrySchema,
} from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { stressCompassEntriesTable } from '@/infra/db/schema/stressCompassEntries';

type CreateArgs = {
    payload: Omit<
        StressCompassEntry,
        'id' | 'createdAt' | 'updatedAt' | 'isLocked'
    >;
};

export async function create({ payload }: CreateArgs) {
    const result = await db
        .insert(stressCompassEntriesTable)
        .values({
            ...payload,
            isLocked: false, // Entries are locked based on day, not at creation
        })
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsed = stressCompassEntrySchema.safeParse(result[0]);
    if (parsed.error) {
        log.error(
            `Stress compass entry schema inconsistency. Error: ${parsed.error}`,
        );
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return (
        result[0] || {
            error: { code: '-1', message: 'Error creating stress compass entry' },
        }
    );
}


