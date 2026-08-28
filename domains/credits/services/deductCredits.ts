import { db } from '@/infra/db';
import { creditsTable } from '@/infra/db/schema/credits';
import { creditTransactionsTable } from '@/infra/db/schema/creditTransactions';
import { eq } from 'drizzle-orm';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { getByUserId } from './getByUserId';
import { FeatureType } from '../entity';
import { FEATURE_COSTS } from '../config';

type DeductCreditsArgs = {
    userId: number;
    featureType: FeatureType;
    metadata?: {
        description?: string;
        [key: string]: string | number | boolean | null | undefined;
    };
};

export async function deductCredits({
    userId,
    featureType,
    metadata = {},
}: DeductCreditsArgs) {
    const amount = FEATURE_COSTS[featureType];

    if (amount <= 0) {
        return {
            error: {
                code: '-1',
                message: 'Invalid feature or no cost required',
            },
        };
    }

    // Get current balance
    const currentCredit = await getByUserId({ userId });
    if (!currentCredit || 'error' in currentCredit) {
        return {
            error: { code: '-1', message: 'Failed to get credit record' },
        };
    }

    const previousBalance = currentCredit.balance;

    // Check if user has enough credits
    if (previousBalance < amount) {
        return {
            error: {
                code: 'INSUFFICIENT_CREDITS',
                message: 'Insufficient credits',
            },
            balance: previousBalance,
            required: amount,
            shortfall: amount - previousBalance,
        };
    }

    const newBalance = previousBalance - amount;

    try {
        // Update credits table
        await db
            .update(creditsTable)
            .set({
                balance: newBalance,
                totalSpent: currentCredit.totalSpent + amount,
                updatedAt: new Date(),
            })
            .where(eq(creditsTable.userId, userId))
            .returning();

        // Record transaction
        await db.insert(creditTransactionsTable).values({
            userId,
            amount: -amount, // Negative for deduction
            type: 'DEDUCTION',
            featureType,
            packageType: null,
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
            amountDeducted: amount,
        };
    } catch (error) {
        log.error(`Failed to deduct credits: ${error}`);
        return catchError(error);
    }
}
