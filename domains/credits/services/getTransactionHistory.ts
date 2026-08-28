import { db } from '@/infra/db';
import { creditTransactionsTable } from '@/infra/db/schema/creditTransactions';
import { eq, desc } from 'drizzle-orm';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { creditTransactionSchema } from '../entity';

type GetTransactionHistoryArgs = {
    userId: number;
    limit?: number;
    offset?: number;
};

export async function getTransactionHistory({
    userId,
    limit = 50,
    offset = 0,
}: GetTransactionHistoryArgs) {
    const result = await db
        .select()
        .from(creditTransactionsTable)
        .where(eq(creditTransactionsTable.userId, userId))
        .orderBy(desc(creditTransactionsTable.createdAt))
        .limit(limit)
        .offset(offset)
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    // Validate all transactions
    const validatedTransactions = result.map((transaction) => {
        const parsed = creditTransactionSchema.safeParse(transaction);
        if (parsed.error) {
            log.error(
                `Credit transaction schema inconsistency. Error: ${parsed.error}`,
            );
            return null;
        }
        return parsed.data;
    });

    return validatedTransactions.filter((t) => t !== null);
}
