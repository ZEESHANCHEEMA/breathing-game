import { db } from '@/infra/db';
import { PracticeSession, practiceSessionSchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { practicesSessionsTable } from '@/infra/db/schema/practicesSessions';

type CreateArgs = {
    payload: Omit<PracticeSession, 'id' | 'createdAt' | 'updatedAt'>;
};
export async function create({ payload }: CreateArgs) {
    const result = await db
        .insert(practicesSessionsTable)
        .values({ ...payload })
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsed = practiceSessionSchema.safeParse(result[0]);
    if (parsed.error) {
        log.error(
            `Practices sessions schema inconsistency. Error: ${parsed.error}`,
        );
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return (
        result[0] || {
            error: { code: '-1', message: 'Error creating practices session ' },
        }
    );
}
