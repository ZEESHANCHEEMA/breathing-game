import { db } from '@/infra/db';
import { eq, and, gt, lte } from 'drizzle-orm';
import { JournalEntry, journalEntrySchema } from '../entity';
import { log } from '@/infra/logger';
import z from 'zod';
import { journalEntriesTable } from '@/infra/db/schema/journalEntries';

type GetArgs = {
    filter: {
        userId: NonNullable<JournalEntry['id']>;
        minDate?: string;
        maxDate?: string;
        type?: string;
    };
};
export async function get({ filter }: GetArgs) {
    const records = await db
        .select()
        .from(journalEntriesTable)
        .where(
            and(
                eq(journalEntriesTable.userId, filter.userId),
                filter.minDate !== undefined
                    ? gt(
                          journalEntriesTable.createdAt,
                          new Date(filter.minDate),
                      )
                    : undefined,
                filter.maxDate !== undefined
                    ? lte(
                          journalEntriesTable.createdAt,
                          new Date(filter.maxDate),
                      )
                    : undefined,
                filter.type !== undefined
                    ? eq(journalEntriesTable.type, filter.type)
                    : undefined,
            ),
        );

    const parsed = z.array(journalEntrySchema).safeParse(records);
    if (parsed.error) {
        log.error(
            `Journal entries schema inconsistency. Error: ${parsed.error}`,
        );
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return parsed.data;
}
