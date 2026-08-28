import { db } from '@/infra/db';
import { eq, and } from 'drizzle-orm';
import {
    StressCompassEntry,
    stressCompassEntrySchema,
} from '../entity';
import { log } from '@/infra/logger';
import z from 'zod';
import { stressCompassEntriesTable } from '@/infra/db/schema/stressCompassEntries';

type GetArgs = {
    filter: {
        userId: number;
        day?: number;
        category?: string;
        includeLocked?: boolean; // For Day-29 reveal, set to true
    };
};

export async function get({ filter }: GetArgs) {
    const records = await db
        .select()
        .from(stressCompassEntriesTable)
        .where(
            and(
                eq(stressCompassEntriesTable.userId, filter.userId),
                filter.day !== undefined
                    ? eq(stressCompassEntriesTable.day, filter.day)
                    : undefined,
                filter.category !== undefined
                    ? eq(stressCompassEntriesTable.category, filter.category)
                    : undefined,
            ),
        );

    // Apply lock logic: if not explicitly including locked, filter out locked entries
    const filteredRecords = filter.includeLocked
        ? records
        : records.filter((record) => !record.isLocked);

    const parsed = z.array(stressCompassEntrySchema).safeParse(filteredRecords);
    if (parsed.error) {
        log.error(
            `Stress compass entries schema inconsistency. Error: ${parsed.error}`,
        );
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return parsed.data;
}

