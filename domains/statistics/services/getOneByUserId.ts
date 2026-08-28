import { db } from '@/infra/db';
import { eq } from 'drizzle-orm';
import { statisticsSchema } from '../entity';
import { log } from '@/infra/logger';
import { statisticsTable } from '@/infra/db/schema/statistics';
import { createIfNotExists } from './createIfNotExists';
import { STATISTICS_INITIAL_PAYLOAD } from '../mock';
import { catchError } from '@/infra/http';

type GetOneByUserIdArgs = { userId: number };
export async function getOneByUserId({ userId }: GetOneByUserIdArgs) {
    const result = await db
        .select()
        .from(statisticsTable)
        .where(eq(statisticsTable.userId, userId));

    if ('error' in result) return catchError(result.error);

    const [statistics] = result;
    if (statistics) {
        const parsed = statisticsSchema.safeParse(statistics);
        if (parsed.error) {
            log.error(
                `Statistics schema inconsistency. Error: ${parsed.error}`,
            );
            return { error: { code: '-1', message: 'Schema inconsistency' } };
        }

        return parsed.data;
    }

    const newStatistics = await createIfNotExists({
        payload: {
            ...STATISTICS_INITIAL_PAYLOAD,
            userId,
        },
    });

    if (!newStatistics || 'error' in newStatistics) return null;

    return newStatistics;
}
