import { PracticeSession } from '../entity';
import { groupByDate } from './groupByDate';
import { get } from './get';

type GetDailyTimeOnPeriodArgs = {
    userId: NonNullable<PracticeSession['userId']>;
    days: number;
    reset?: boolean;
};
export const getDailyTime = async ({
    userId,
    days,
    reset,
}: GetDailyTimeOnPeriodArgs) => {
    const today = new Date();
    const daysAgo = new Date(new Date(today).setDate(today.getDate() - days));
    const practicesSessions = await get({
        filter: {
            userId,
            minDate: daysAgo.toISOString(),
            maxDate: today.toISOString(),
            reset,
        },
    }).then((result) => {
        if ('error' in result) return [];
        return result;
    });
    const groups = groupByDate(practicesSessions);
    const groupsWithTimeSum = groups.map(({ date, sessions }) => ({
        date,
        sum: sessions.reduce((sum, { practiceId, duration }) => {
            if (practiceId === null) return sum + 0;
            return sum + duration;
        }, 0),
    }));

    const placeholderDates = new Array(days).fill(0).map((_, index) => {
        const date = new Date(
            daysAgo.getFullYear(),
            daysAgo.getMonth(),
            daysAgo.getDate(),
        );
        date.setDate(daysAgo.getDate() + index);
        return {
            sum: 0,
            date: date.toISOString(),
        };
    });
    const missingDates = placeholderDates.filter((placeholder) => {
        return !groups.some((group) => {
            return (
                new Date(group.date).getDate() ===
                new Date(placeholder.date).getDate()
            );
        });
    });

    const dates = missingDates
        .concat(groupsWithTimeSum)
        .sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        );

    return dates;
};
