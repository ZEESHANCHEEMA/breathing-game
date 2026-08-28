import { db, usersTable } from '@/infra/db';
import { eq } from 'drizzle-orm';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { subscriptionSchema } from '../entity';

type GetSubscriptionByUserIdArgs = { userId: number };

export async function getSubscriptionByUserId({
    userId,
}: GetSubscriptionByUserIdArgs) {
    const result = await db
        .select({
            userId: usersTable.id,
            status: usersTable.subscriptionStatus,
            startDate: usersTable.subscriptionStartDate,
            endDate: usersTable.subscriptionEndDate,
            revenueCatId: usersTable.revenueCatId,
            lastCheck: usersTable.lastSubscriptionCheck,
        })
        .from(usersTable)
        .where(eq(usersTable.id, userId))
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const [subscription] = result;
    if (!subscription) return null;

    const parsed = subscriptionSchema.safeParse(subscription);
    if (parsed.error) {
        log.error(`Subscription schema inconsistency. Error: ${parsed.error}`);
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return parsed.data;
}
