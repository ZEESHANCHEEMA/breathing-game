import { db } from '@/infra/db';
import { eq } from 'drizzle-orm';
import { statisticsSchema } from '../entity';
import { log } from '@/infra/logger';
import z from 'zod';
import { User } from '@/domains/users';
import { statisticsTable } from '@/infra/db/schema/statistics';

type GetArgs = { filter: { userId: User['id'] } };
export async function get({ filter }: GetArgs) {
    const records = await db
        .select()
        .from(statisticsTable)
        .where(eq(statisticsTable.userId, filter.userId));

    const parsed = z.array(statisticsSchema).safeParse(records);
    if (parsed.error) {
        log.error(`Statistics schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return parsed.data;
}
