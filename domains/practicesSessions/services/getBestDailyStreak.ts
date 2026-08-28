import { db } from '@/infra/db';
import { practicesSessionsTable } from '@/infra/db/schema/practicesSessions';
import { getDayOfYear, getWeek } from 'date-fns';
import { and, eq, gt, inArray, sql } from 'drizzle-orm';
import { PracticeSession } from '../entity';
import { getDailyStreak } from '@/utils/getDailyStreak';
import { log } from '@/infra/logger';

type GetBestDailyStreakArgs = {
    userId: NonNullable<PracticeSession['userId']>;
    practiceIds?: NonNullable<PracticeSession['practiceId']>[];
    currentWeek?: boolean;
    timeThreshold?: number;
};
export const getBestDailyStreak = async ({
    userId,
    practiceIds,
    currentWeek,
    timeThreshold = 0,
}: GetBestDailyStreakArgs) => {
    const today = new Date();
    const oneWeekAgo = new Date(new Date(today).setDate(today.getDate() - 7));

    const baseQuery = db
        .select({
            local_date:
                sql<string>`DATE(${practicesSessionsTable.createdAt})`.as(
                    'local_date',
                ),
            date: practicesSessionsTable.createdAt,
            duration: practicesSessionsTable.duration,
        })
        .from(practicesSessionsTable)
        .where(
            and(
                userId ? eq(practicesSessionsTable.userId, userId) : undefined,
                practiceIds
                    ? inArray(practicesSessionsTable.practiceId, practiceIds)
                    : undefined,
                currentWeek
                    ? gt(practicesSessionsTable.createdAt, oneWeekAgo)
                    : undefined,
            ),
        )
        .as('base');

    const queryResult = await db
        .select({
            local_date: baseQuery.local_date,
            date: sql<number>`MIN(${baseQuery.date})`.as('timeSum'),
            count: sql<number>`COUNT(*)`,
            timeSum: sql<number>`SUM(${baseQuery.duration})`.as('timeSum'),
        })
        .from(baseQuery)
        .groupBy(baseQuery.local_date)
        .orderBy(baseQuery.local_date);

    if ('error' in queryResult) {
        log.error(
            `Error querying best daily streak. Error: ${queryResult.error}`,
        );
        return 0;
    }

    if (queryResult.length === 0) return 0;

    const daysWithDates = queryResult
        .filter(({ date, timeSum }) => {
            const isCurrentWeek = currentWeek
                ? getWeek(date) === getWeek(today)
                : true;
            const reachesThreshold = timeSum > timeThreshold;
            return isCurrentWeek && reachesThreshold;
        })
        .map((item) => ({
            date: new Date(item.date),
            isPlaceholder: false,
        }));
    const daysAgo = daysWithDates[0]?.date
        ? new Date(daysWithDates[0].date)
        : new Date();

    const referenceDay = daysWithDates[daysWithDates.length - 1];
    const days = referenceDay
        ? getDayOfYear(referenceDay.date) - getDayOfYear(daysAgo)
        : 0;
    const placeholderDates = new Array(days).fill(0).map((_, index) => {
        const date = new Date(
            daysAgo.getFullYear(),
            daysAgo.getMonth(),
            daysAgo.getDate(),
        );
        date.setDate(daysAgo.getDate() + index + 1);

        return { date, isPlaceholder: true };
    });
    const missingDates = placeholderDates.filter((placeholder) => {
        return !daysWithDates.some(({ date }) => {
            return (
                new Date(date).getDate() ===
                new Date(placeholder.date).getDate()
            );
        });
    });
    const dates = missingDates
        .concat(daysWithDates)
        .sort(
            (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
        );

    const bestStreak = getDailyStreak(dates);

    return bestStreak;
};
