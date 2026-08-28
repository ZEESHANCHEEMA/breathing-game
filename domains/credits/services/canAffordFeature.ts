import { FeatureType } from '../entity';
import { FEATURE_COSTS } from '../config';
import { getBalance } from './getBalance';

type CanAffordFeatureArgs = {
    userId: number;
    featureType: FeatureType;
};

export async function canAffordFeature({
    userId,
    featureType,
}: CanAffordFeatureArgs) {
    const balanceResult = await getBalance({ userId });

    if ('error' in balanceResult) {
        return { canAfford: false, balance: 0, cost: 0 };
    }

    const cost = FEATURE_COSTS[featureType];
    const canAfford = balanceResult.balance >= cost;

    return {
        canAfford,
        balance: balanceResult.balance,
        cost,
        shortfall: canAfford ? 0 : cost - balanceResult.balance,
    };
}
