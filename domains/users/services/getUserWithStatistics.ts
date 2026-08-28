import { db, usersTable } from '@/infra/db';
import { eq } from 'drizzle-orm';
import { User, userSchema } from '../entity';
import { log } from '@/infra/logger';
import z from 'zod';
import { catchError } from '@/infra/db/error';
import { statisticsTable } from '@/infra/db/schema/statistics';
import {
    STATISTICS_INITIAL_PAYLOAD,
    statisticsSchema,
    statisticsServices,
} from '@/domains/statistics';

type GetUserWithStatisticsArgs = { id: User['id'] };
export async function getUserWithStatistics({ id }: GetUserWithStatisticsArgs) {
    const result = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.id, id))
        .leftJoin(statisticsTable, eq(usersTable.id, statisticsTable.userId))
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const [record] = result;
    if (!record) return null;

    const parsedResult = z
        .object({ users: userSchema, statistics: statisticsSchema.nullable() })
        .safeParse(record);

    if (parsedResult.error) {
        log.error(
            `Users or statistics schema inconsistency. Error: ${parsedResult.error}`,
        );
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    if (parsedResult.data.statistics === null) {
        const statistics = await statisticsServices.create({
            payload: {
                ...STATISTICS_INITIAL_PAYLOAD,
                userId: parsedResult.data.users.id,
            },
        });

        if (!statistics || 'error' in statistics) return null;

        return { users: parsedResult.data.users, statistics };
    }

    return parsedResult.data;
}
