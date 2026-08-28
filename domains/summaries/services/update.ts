import { db } from '@/infra/db';
import { Summary, summarySchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { eq } from 'drizzle-orm';
import { summariesTable } from '@/infra/db/schema/summaries';

type UpdateArgs = {
    id: Summary['id'];
    payload: Omit<Partial<Summary>, 'id' | 'createdAt' | 'updatedAt'>;
};
export async function update({ id, payload }: UpdateArgs) {
    const result = await db
        .update(summariesTable)
        .set({ ...payload })
        .where(eq(summariesTable.id, id))
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsed = summarySchema.safeParse(result[0]);
    if (parsed.error) {
        log.error(`Summary schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return result[0];
}
