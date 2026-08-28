import { db } from '@/infra/db';
import { Statistics, statisticsSchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { statisticsTable } from '@/infra/db/schema/statistics';

type CreateArgs = {
    payload: Omit<Statistics, 'id' | 'createdAt' | 'updatedAt'>;
};
export async function create({ payload }: CreateArgs) {
    const result = await db
        .insert(statisticsTable)
        .values({ ...payload })
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsed = statisticsSchema.safeParse(result[0]);
    if (parsed.error) {
        log.error(`Statistics schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return (
        result[0] || {
            error: { code: '-1', message: 'Error creating statistics' },
        }
    );
}
