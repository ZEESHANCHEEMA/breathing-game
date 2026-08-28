import { db } from '@/infra/db';
import { eq } from 'drizzle-orm';
import { statisticsSchema } from '../entity';
import { log } from '@/infra/logger';
import { statisticsTable } from '@/infra/db/schema/statistics';
import { catchError } from '@/infra/http';

type GetOneByIdArgs = { id: number };
export async function getOneById({ id }: GetOneByIdArgs) {
    const result = await db
        .select()
        .from(statisticsTable)
        .where(eq(statisticsTable.id, id));

    if ('error' in result) return catchError(result.error);

    const [statistics] = result;
    const parsed = statisticsSchema.safeParse(statistics);
    if (parsed.error) {
        log.error(`Statistics schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return parsed.data;
}
