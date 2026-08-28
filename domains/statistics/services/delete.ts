import { db } from '@/infra/db';
import { eq } from 'drizzle-orm';
import { catchError } from '@/infra/db/error';
import { statisticsTable } from '@/infra/db/schema/statistics';

type DeleteArgs = { id: number };
export async function deleteStatistics({ id }: DeleteArgs) {
    const result = await db
        .delete(statisticsTable)
        .where(eq(statisticsTable.id, id))
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);
    if (result.length === 0) return null;

    return;
}
