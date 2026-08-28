import { db } from '@/infra/db';
import { eq, and } from 'drizzle-orm';
import {
    StressCompassEntry,
    stressCompassEntrySchema,
    StressCompassEntryUpdate,
} from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { stressCompassEntriesTable } from '@/infra/db/schema/stressCompassEntries';

type UpdateArgs = {
    id: number;
    payload: StressCompassEntryUpdate;
};

export async function update({ id, payload }: UpdateArgs) {
    // Don't allow updating locked entries (unless it's Day 29+)
    const existing = await db
        .select()
        .from(stressCompassEntriesTable)
        .where(eq(stressCompassEntriesTable.id, id))
        .limit(1);

    if (existing.length === 0) {
        return { error: { code: '404', message: 'Entry not found' } };
    }

    if (existing[0].isLocked) {
        return {
            error: {
                code: '403',
                message: 'Entry is locked until Day 29',
            },
        };
    }

    const result = await db
        .update(stressCompassEntriesTable)
        .set({
            ...payload,
            updatedAt: new Date(),
        })
        .where(eq(stressCompassEntriesTable.id, id))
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

    return result[0];
}


