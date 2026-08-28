import { PracticeSession } from '../entity';
import { get } from './get';

type GetPracticesGroupsArgs = {
    userId: NonNullable<PracticeSession['userId']>;
    minDate?: string;
    maxDate?: string;
    reset?: boolean;
};
export const getPracticesGroups = async ({
    userId,
    minDate,
    maxDate,
    reset,
}: GetPracticesGroupsArgs) => {
    const simpleList = await get({
        filter: { userId, minDate, maxDate, reset },
    }).then((result) => {
        if ('error' in result) return [];
        return result;
    });
    const validList = simpleList.filter(
        ({ practiceId }) =>
            typeof practiceId === 'number' && !Number.isNaN(practiceId),
    );
    const grouped = Object.groupBy(validList, ({ practiceId }) => practiceId!);
    const groups = Object.entries(grouped).map(([practiceId, sessions]) => ({
        practiceId: parseInt(practiceId),
        sessions: sessions || [],
    }));

    return groups;
};
