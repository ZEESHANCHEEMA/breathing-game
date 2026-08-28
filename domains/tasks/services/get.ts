import { db } from '@/infra/db';
import { eq, and, gt, lte, asc } from 'drizzle-orm';
import { Task, taskSchema } from '../entity';
import { log } from '@/infra/logger';
import z from 'zod';
import { tasksTable } from '@/infra/db/schema/tasks';

type GetArgs = {
    filter: {
        userId: NonNullable<Task['id']>;
        minScheduledDate?: string;
        maxScheduledDate?: string;
    };
};
export async function get({ filter }: GetArgs) {
    const records = await db
        .select()
        .from(tasksTable)
        .where(
            and(
                eq(tasksTable.userId, filter.userId),
                filter.minScheduledDate !== undefined
                    ? gt(
                          tasksTable.createdAt,
                          new Date(filter.minScheduledDate),
                      )
                    : undefined,
                filter.maxScheduledDate !== undefined
                    ? lte(
                          tasksTable.createdAt,
                          new Date(filter.maxScheduledDate),
                      )
                    : undefined,
            ),
        )
        .orderBy(asc(tasksTable.createdAt));

    const parsed = z.array(taskSchema).safeParse(records);
    if (parsed.error) {
        log.error(`Tasks schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return parsed.data;
}
