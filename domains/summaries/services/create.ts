import { db } from '@/infra/db';
import { Summary, summarySchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { summariesTable } from '@/infra/db/schema/summaries';

type CreateArgs = { payload: Omit<Summary, 'id' | 'createdAt' | 'updatedAt'> };
export async function create({ payload }: CreateArgs) {
    const result = await db
        .insert(summariesTable)
        .values({ ...payload })
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsed = summarySchema.safeParse(result[0]);
    if (parsed.error) {
        log.error(`Summary schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return (
        result[0] || {
            error: { code: '-1', message: 'Error creating summary' },
        }
    );
}
