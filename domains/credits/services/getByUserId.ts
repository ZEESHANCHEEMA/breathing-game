import { db } from '@/infra/db';
import { creditSchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { creditsTable } from '@/infra/db/schema/credits';
import { eq } from 'drizzle-orm';
import { CREDIT_INITIAL_PAYLOAD } from '../mock';
import { create } from './create';

type GetByUserIdArgs = { userId: number };

export async function getByUserId({ userId }: GetByUserIdArgs) {
    const result = await db
        .select()
        .from(creditsTable)
        .where(eq(creditsTable.userId, userId))
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const [credit] = result;

    // If no credit record exists, create one
    if (!credit) {
        const newCredit = await create({
            payload: {
                ...CREDIT_INITIAL_PAYLOAD,
                userId,
            },
        });

        if (!newCredit || 'error' in newCredit) return null;

        return newCredit;
    }

    const parsed = creditSchema.safeParse(credit);
    if (parsed.error) {
        log.error(`Credit schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return parsed.data;
}
