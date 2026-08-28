import { db } from '@/infra/db';
import { eq } from 'drizzle-orm';
import { summarySchema } from '../entity';
import { log } from '@/infra/logger';
import { summariesTable } from '@/infra/db/schema/summaries';
import { createIfNotExists } from './createIfNotExists';
import { SUMMARY_INITIAL_PAYLOAD } from '../mock';
import { catchError } from '@/infra/http';

type GetOneByUserIdArgs = { userId: number };
export async function getOneByUserId({ userId }: GetOneByUserIdArgs) {
    const result = await db
        .select()
        .from(summariesTable)
        .where(eq(summariesTable.userId, userId));

    if ('error' in result) return catchError(result.error);

    const [summary] = result;
    if (summary) {
        const parsed = summarySchema.safeParse(summary);
        if (parsed.error) {
            log.error(`Summary schema inconsistency. Error: ${parsed.error}`);
            return { error: { code: '-1', message: 'Schema inconsistency' } };
        }

        return parsed.data;
    }

    const newSummary = await createIfNotExists({
        payload: {
            ...SUMMARY_INITIAL_PAYLOAD,
            userId,
        },
    });

    if (!newSummary || 'error' in newSummary) return null;

    return newSummary;
}
