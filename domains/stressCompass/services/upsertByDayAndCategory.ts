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
import { StressCompassCategory } from '../categories';

type UpsertArgs = {
    userId: number;
    day: number;
    category: StressCompassCategory;
    payload: StressCompassEntryUpdate & {
        whatGaveEnergy?: string;
        whatSappedEnergy?: string;
        whatDidYouLearn?: string;
        energyRating?: number;
    };
};

export async function upsertByDayAndCategory({
    userId,
    day,
    category,
    payload,
}: UpsertArgs) {
    // Check if entry exists
    const existing = await db
        .select()
        .from(stressCompassEntriesTable)
        .where(
            and(
                eq(stressCompassEntriesTable.userId, userId),
                eq(stressCompassEntriesTable.day, day),
                eq(stressCompassEntriesTable.category, category),
            ),
        )
        .limit(1);

    if (existing.length > 0) {
        // Update existing entry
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
            .where(eq(stressCompassEntriesTable.id, existing[0].id))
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
    } else {
        // Create new entry
        const result = await db
            .insert(stressCompassEntriesTable)
            .values({
                userId,
                day,
                category,
                whatGaveEnergy: payload.whatGaveEnergy || '',
                whatSappedEnergy: payload.whatSappedEnergy || '',
                whatDidYouLearn: payload.whatDidYouLearn || '',
                energyRating: payload.energyRating || 5,
                isLocked: false,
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

        return result[0];
    }
}

