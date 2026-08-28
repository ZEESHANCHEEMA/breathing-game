import { db } from '@/infra/db';
import { Task, taskSchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { tasksTable } from '@/infra/db/schema/tasks';
import { eq } from 'drizzle-orm';

type UpdateArgs = {
    altId: NonNullable<Task['alt_id']>;
    payload: Partial<Pick<Task, 'text' | 'checked'>>;
};
export async function updateByAltId({ altId, payload }: UpdateArgs) {
    const result = await db
        .update(tasksTable)
        .set({ ...payload })
        .where(eq(tasksTable.alt_id, altId))
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsed = taskSchema.safeParse(result[0]);
    if (parsed.error) {
        log.error(`Task schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return (
        result[0] || {
            error: { code: '-1', message: 'Error creating task ' },
        }
    );
}
