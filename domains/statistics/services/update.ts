import { db } from '@/infra/db';
import { Statistics, statisticsSchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { eq } from 'drizzle-orm';
import { statisticsTable } from '@/infra/db/schema/statistics';

type UpdateArgs = {
    id: Statistics['id'];
    payload: Omit<Partial<Statistics>, 'id' | 'createdAt' | 'updatedAt'>;
};
export async function update({ id, payload }: UpdateArgs) {
    const result = await db
        .update(statisticsTable)
        .set({ ...payload })
        .where(eq(statisticsTable.id, id))
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsed = statisticsSchema.safeParse(result[0]);
    if (parsed.error) {
        log.error(`Statistics schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return result[0];
}
