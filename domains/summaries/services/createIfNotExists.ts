import { Summary } from '../entity';
import { catchError } from '@/infra/db/error';
import { userServices } from '@/domains/users';
import { create } from './create';

type CreateArgs = {
    payload: Omit<Summary, 'id' | 'createdAt' | 'updatedAt'> & {
        userId: NonNullable<Summary['userId']>;
    };
};
export async function createIfNotExists({ payload }: CreateArgs) {
    const user = await userServices.getUser({
        id: payload.userId,
    });

    if (!user) return null;
    if ('error' in user) return catchError(user.error);

    const summary = await create({ payload });

    if ('error' in summary)
        return { error: { code: '-1', message: 'Error creating summary' } };

    return summary;
}
