import { db } from '@/infra/db';
import { Task, taskSchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { tasksTable } from '@/infra/db/schema/tasks';

type CreateArgs = {
    payload: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>;
};
export async function create({ payload }: CreateArgs) {
    const result = await db
        .insert(tasksTable)
        .values({ ...payload })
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
