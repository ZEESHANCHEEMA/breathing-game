import { db } from '@/infra/db';
import { Credit, creditSchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { creditsTable } from '@/infra/db/schema/credits';

type CreateArgs = {
    payload: Omit<Credit, 'id' | 'createdAt' | 'updatedAt'>;
};

export async function create({ payload }: CreateArgs) {
    const result = await db
        .insert(creditsTable)
        .values({ ...payload })
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsed = creditSchema.safeParse(result[0]);
    if (parsed.error) {
        log.error(`Credit schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return (
        result[0] || {
            error: { code: '-1', message: 'Error creating credit record' },
        }
    );
}
