import { db } from '@/infra/db';
import { eq, and } from 'drizzle-orm';
import {
    StressCompassEntry,
    stressCompassEntrySchema,
} from '../entity';
import { log } from '@/infra/logger';
import z from 'zod';
import { stressCompassEntriesTable } from '@/infra/db/schema/stressCompassEntries';
import { STRESS_COMPASS_CATEGORIES } from '../categories';

type GetByDayArgs = {
    userId: number;
    day: number;
    includeLocked?: boolean;
};

export async function getByDay({
    userId,
    day,
    includeLocked = false,
}: GetByDayArgs) {
    const records = await db
        .select()
        .from(stressCompassEntriesTable)
        .where(
            and(
                eq(stressCompassEntriesTable.userId, userId),
                eq(stressCompassEntriesTable.day, day),
            ),
        );

    // Apply lock logic
    const filteredRecords = includeLocked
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


