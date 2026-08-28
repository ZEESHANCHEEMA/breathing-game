import { Credit, CreditTransaction } from './entity';

export const CREDIT_INITIAL_PAYLOAD: Omit<
    Credit,
    'id' | 'createdAt' | 'updatedAt' | 'userId'
> = {
    balance: 0,
    totalPurchased: 0,
    totalSpent: 0,
};

export const CREDIT_MOCK: Credit = {
    id: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 0,
    ...CREDIT_INITIAL_PAYLOAD,
};

export const CREDIT_TRANSACTION_MOCK: CreditTransaction = {
    id: 0,
    amount: 0,
    type: 'PURCHASE',
    featureType: null,
    packageType: null,
    metadata: null,
    createdAt: new Date(),
    userId: 0,
};
