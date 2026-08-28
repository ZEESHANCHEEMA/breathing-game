import { db } from '@/infra/db';
import { creditsTable } from '@/infra/db/schema/credits';
import { creditTransactionsTable } from '@/infra/db/schema/creditTransactions';
import { eq } from 'drizzle-orm';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { getByUserId } from './getByUserId';
import { PackageType } from '../entity';

type AddCreditsArgs = {
    userId: number;
    amount: number;
    packageType?: PackageType | null;
    metadata?: {
        description?: string;
        [key: string]: string | number | boolean | null | undefined;
    };
};

export async function addCredits({
    userId,
    amount,
    packageType = null,
    metadata = {},
}: AddCreditsArgs) {
    if (amount <= 0) {
        return { error: { code: '-1', message: 'Amount must be positive' } };
    }

    // Get current balance
    const currentCredit = await getByUserId({ userId });
    if (!currentCredit || 'error' in currentCredit) {
        return {
            error: { code: '-1', message: 'Failed to get credit record' },
        };
    }

    const previousBalance = currentCredit.balance;
    const newBalance = previousBalance + amount;

    try {
        // Update credits table
        await db
            .update(creditsTable)
            .set({
                balance: newBalance,
                totalPurchased: currentCredit.totalPurchased + amount,
                updatedAt: new Date(),
            })
            .where(eq(creditsTable.userId, userId))
            .returning();

        // Record transaction
        await db.insert(creditTransactionsTable).values({
            userId,
            amount,
            type: 'PURCHASE',
            featureType: null,
            packageType,
            metadata: {
                ...metadata,
                previousBalance,
                newBalance,
            },
        });

        return {
            success: true,
            balance: newBalance,
            previousBalance,
            amountAdded: amount,
        };
    } catch (error) {
        log.error(`Failed to add credits: ${error}`);
        return catchError(error);
    }
}
