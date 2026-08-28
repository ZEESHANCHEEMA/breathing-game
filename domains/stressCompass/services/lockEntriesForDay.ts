import { db } from '@/infra/db';
import { eq, and, lte } from 'drizzle-orm';
import { catchError } from '@/infra/db/error';
import { stressCompassEntriesTable } from '@/infra/db/schema/stressCompassEntries';
import { CHALLENGE_DURATION_DAYS } from '../categories';

type LockEntriesArgs = {
    userId: number;
    day: number; // Lock entries up to this day
};

export async function lockEntriesForDay({
    userId,
    day,
}: LockEntriesArgs) {
    // Lock all entries for days up to and including the specified day
    const result = await db
        .update(stressCompassEntriesTable)
        .set({
            isLocked: true,
            updatedAt: new Date(),
        })
        .where(
            and(
                eq(stressCompassEntriesTable.userId, userId),
                lte(stressCompassEntriesTable.day, day),
            ),
        )
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    return result;
}


