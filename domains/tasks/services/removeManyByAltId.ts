import { db } from '@/infra/db';
import { inArray } from 'drizzle-orm';
import { Task } from '../entity';
import { tasksTable } from '@/infra/db/schema/tasks';
import { catchError } from '@/infra/db/error';

type GetArgs = {
    altIds: NonNullable<Task['alt_id']>[];
};
export async function removeManyByAltId({ altIds }: GetArgs) {
    const result = await db
        .delete(tasksTable)
        .where(inArray(tasksTable.alt_id, altIds))
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);
}
