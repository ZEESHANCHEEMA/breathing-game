import { getByUserId } from './getByUserId';

type GetBalanceArgs = { userId: number };

export async function getBalance({ userId }: GetBalanceArgs) {
    const credit = await getByUserId({ userId });

    if (!credit || 'error' in credit) {
        return {
            error: { code: '-1', message: 'Failed to get credit balance' },
        };
    }

    return {
        balance: credit.balance,
        totalPurchased: credit.totalPurchased,
        totalSpent: credit.totalSpent,
    };
}
