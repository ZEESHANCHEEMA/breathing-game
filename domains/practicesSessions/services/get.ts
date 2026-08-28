import { db } from '@/infra/db';
import { eq, and, inArray, gt, lte } from 'drizzle-orm';
import { PracticeSession, practiceSessionSchema } from '../entity';
import { log } from '@/infra/logger';
import z from 'zod';
import { practicesSessionsTable } from '@/infra/db/schema/practicesSessions';
import { statisticsServices } from '@/domains/statistics';

type GetArgs = {
    filter: {
        userId: NonNullable<PracticeSession['id']>;
        practiceIds?: NonNullable<PracticeSession['practiceId']>[];
        minDate?: string;
        maxDate?: string;
        reset?: boolean;
    };
};
export async function get({ filter }: GetArgs) {
    let minDate: string | undefined = undefined;

    if (filter.minDate) minDate = filter.minDate;
    if (filter.reset) {
        const statistics = await statisticsServices
            .getOneByUserId({
                userId: filter.userId,
            })
            .then((result) => {
                if (!result || 'error' in result) return null;
                return result;
            });
        const resetDate = statistics?.resetDate;
        if (resetDate) minDate = resetDate.toISOString();
    }

    const records = await db
        .select()
        .from(practicesSessionsTable)
        .where(
            and(
                eq(practicesSessionsTable.userId, filter.userId),
                filter.practiceIds
                    ? inArray(
                          practicesSessionsTable.practiceId,
                          filter.practiceIds,
                      )
                    : undefined,
                minDate !== undefined
                    ? gt(practicesSessionsTable.createdAt, new Date(minDate))
                    : undefined,
                filter.maxDate !== undefined
                    ? lte(
                          practicesSessionsTable.createdAt,
                          new Date(filter.maxDate),
                      )
                    : undefined,
            ),
        );

    const parsed = z.array(practiceSessionSchema).safeParse(records);
    if (parsed.error) {
        log.error(
            `Practices sessions schema inconsistency. Error: ${parsed.error}`,
        );
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    return parsed.data;
}
