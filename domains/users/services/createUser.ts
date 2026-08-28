import { db, usersTable } from '@/infra/db';
import { User, userSchema } from '../entity';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import {
    STATISTICS_INITIAL_PAYLOAD,
    statisticsServices,
} from '@/domains/statistics';
import { creditsServices } from '@/domains/credits';

type CreateUserArgs = {
    payload: Omit<User, 'id' | 'createdAt' | 'updatedAt'>;
};
export async function createUser({ payload }: CreateUserArgs) {
    const result = await db
        .insert(usersTable)
        .values({ ...payload })
        .returning()
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const parsedUser = userSchema.safeParse(result[0]);
    if (parsedUser.error) {
        log.error(`Users schema inconsistency. Error: ${parsedUser.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    await statisticsServices.create({
        payload: { ...STATISTICS_INITIAL_PAYLOAD, userId: parsedUser.data.id },
    });

    // Create credits record with 600 credits for new users
    await creditsServices.create({
        payload: {
            balance: 600,
            totalPurchased: 600,
            totalSpent: 0,
            userId: parsedUser.data.id,
        },
    });

    return (
        result[0] || { error: { code: '-1', message: 'Error creating user' } }
    );
}
