import { checkSubscriptionAccess } from './checkSubscriptionAccess';

type HasUnlimitedAccessArgs = { userId: number };

export async function hasUnlimitedAccess({ userId }: HasUnlimitedAccessArgs) {
    const accessCheck = await checkSubscriptionAccess({ userId });
    return accessCheck.hasAccess;
}
