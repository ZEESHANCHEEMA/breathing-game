import { PracticeSession } from '../entity';
import { getPracticesGroups } from './getPracticesGroups';

type QueryTimeByPracticeArgs = {
    userId: NonNullable<PracticeSession['userId']>;
    practiceIds?: NonNullable<PracticeSession['practiceId']>[];
};
export const getTimeByPractices = async ({
    userId,
    practiceIds,
}: QueryTimeByPracticeArgs) => {
    const allGroups = await getPracticesGroups({ userId }).catch(() => []);
    const groups = allGroups.filter(({ practiceId }) =>
        practiceIds ? practiceIds.includes(practiceId) : true,
    );

    if (groups.length === 0) return 0;

    const groupsTotals = groups.map(({ sessions }) => {
        return sessions.reduce((sum, { duration }) => {
            return sum + duration;
        }, 0);
    });

    return groupsTotals.reduce((sum, groupTotal) => {
        return sum + groupTotal;
    }, 0);
};
