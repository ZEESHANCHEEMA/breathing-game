import { db } from '@/infra/db';
import { eq } from 'drizzle-orm';
import {
    StressCompassEntry,
    stressCompassEntrySchema,
} from '../entity';
import { log } from '@/infra/logger';
import z from 'zod';
import { stressCompassEntriesTable } from '@/infra/db/schema/stressCompassEntries';
import { CHALLENGE_DURATION_DAYS } from '../categories';

type GetAllForRevealArgs = {
    userId: number;
};

export async function getAllForReveal({ userId }: GetAllForRevealArgs) {
    const records = await db
        .select()
        .from(stressCompassEntriesTable)
        .where(eq(stressCompassEntriesTable.userId, userId));

    const parsed = z.array(stressCompassEntrySchema).safeParse(records);
    if (parsed.error) {
        log.error(
            `Stress compass entries schema inconsistency. Error: ${parsed.error}`,
        );
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    // Group by day and category for easier processing
    const grouped = parsed.data.reduce(
        (acc, entry) => {
            if (!acc[entry.day]) {
                acc[entry.day] = {};
            }
            acc[entry.day][entry.category] = entry;
            return acc;
        },
        {} as Record<
            number,
            Record<string, StressCompassEntry>
        >,
    );

    return {
        entries: parsed.data,
        grouped,
        totalEntries: parsed.data.length,
        expectedEntries: CHALLENGE_DURATION_DAYS * 10, // 28 days × 10 categories
    };
}


