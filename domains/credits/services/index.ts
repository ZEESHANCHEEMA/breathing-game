import { create } from './create';
import { getByUserId } from './getByUserId';
import { getBalance } from './getBalance';
import { addCredits } from './addCredits';
import { deductCredits } from './deductCredits';
import { canAffordFeature } from './canAffordFeature';
import { getTransactionHistory } from './getTransactionHistory';

export const creditsServices = {
    create,
    getByUserId,
    getBalance,
    addCredits,
    deductCredits,
    canAffordFeature,
    getTransactionHistory,
};
