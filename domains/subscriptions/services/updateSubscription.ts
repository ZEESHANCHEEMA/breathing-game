import { db, usersTable } from '@/infra/db';
import { eq } from 'drizzle-orm';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { SubscriptionStatus } from '../entity';

type UpdateSubscriptionArgs = {
    userId: number;
    status: SubscriptionStatus;
    startDate?: Date | null;
    endDate?: Date | null;
    revenueCatId?: string | null;
};

export async function updateSubscription({
    userId,
    status,
    startDate,
    endDate,
    revenueCatId,
}: UpdateSubscriptionArgs) {
    try {
        const updateData: {
            subscriptionStatus: SubscriptionStatus;
            lastSubscriptionCheck: Date;
            updatedAt: Date;
            subscriptionStartDate?: Date | null;
            subscriptionEndDate?: Date | null;
            revenueCatId?: string | null;
        } = {
            subscriptionStatus: status,
            lastSubscriptionCheck: new Date(),
            updatedAt: new Date(),
        };

        if (startDate !== undefined)
            updateData.subscriptionStartDate = startDate;
        if (endDate !== undefined) updateData.subscriptionEndDate = endDate;
        if (revenueCatId !== undefined) updateData.revenueCatId = revenueCatId;

        const [updatedUser] = await db
            .update(usersTable)
            .set(updateData)
            .where(eq(usersTable.id, userId))
            .returning({
                userId: usersTable.id,
                status: usersTable.subscriptionStatus,
                startDate: usersTable.subscriptionStartDate,
                endDate: usersTable.subscriptionEndDate,
                revenueCatId: usersTable.revenueCatId,
                lastCheck: usersTable.lastSubscriptionCheck,
            });

        return updatedUser || null;
    } catch (error) {
        log.error(`Failed to update subscription: ${error}`);
        return catchError(error);
    }
}
