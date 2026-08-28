import { Statistics } from '../entity';
import { catchError } from '@/infra/db/error';
import { userServices } from '@/domains/users';
import { create } from './create';

type CreateArgs = {
    payload: Omit<Statistics, 'id' | 'createdAt' | 'updatedAt'> & {
        userId: NonNullable<Statistics['userId']>;
    };
};
export async function createIfNotExists({ payload }: CreateArgs) {
    const user = await userServices.getUser({
        id: payload.userId,
    });

    if (!user) return null;
    if ('error' in user) return catchError(user.error);

    const statistics = await create({ payload });

    if ('error' in statistics)
        return { error: { code: '-1', message: 'Error creating statistics' } };

    return statistics;
}
