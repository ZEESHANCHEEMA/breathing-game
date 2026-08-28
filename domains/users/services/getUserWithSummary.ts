import { db, usersTable } from '@/infra/db';
import { eq } from 'drizzle-orm';
import { User, userSchema } from '../entity';
import { log } from '@/infra/logger';
import z from 'zod';
import { catchError } from '@/infra/db/error';
import { summariesTable } from '@/infra/db/schema/summaries';
import {
    SUMMARY_INITIAL_PAYLOAD,
    summarySchema,
    summariesServices,
} from '@/domains/summaries';
import { getWeek } from 'date-fns';

type GetUserWithSummaryArgs = { id: User['id'] };
export async function getUserWithSummary({ id }: GetUserWithSummaryArgs) {
    const result = await db
        .select()
        .from(usersTable)
        .where(eq(usersTable.id, id))
        .leftJoin(summariesTable, eq(usersTable.id, summariesTable.userId))
        .catch((error) => ({ error }));

    if ('error' in result) return catchError(result.error);

    const [record] = result;
    if (!record) return null;

    const parsedResult = z
        .object({ users: userSchema, summaries: summarySchema.nullable() })
        .safeParse(record);

    if (parsedResult.error) {
        log.error(
            `Users or summary schema inconsistency. Error: ${parsedResult.error}`,
        );
        return { error: { code: '-1', message: 'Schema inconsistency' } };
    }

    if (parsedResult.data.summaries === null) {
        const summary = await summariesServices.create({
            payload: {
                ...SUMMARY_INITIAL_PAYLOAD,
                userId: parsedResult.data.users.id,
            },
        });

        if (!summary || 'error' in summary) return null;

        return { users: parsedResult.data.users, summaries: summary };
    }

    const today = new Date();
    const isPastWeek =
        getWeek(new Date(parsedResult.data.summaries.updatedAt)) !==
        getWeek(today);
    if (isPastWeek) {
        const summaries = await summariesServices.update({
            id: parsedResult.data.summaries.id,
            payload: {
                challenge_checkin: {
                    ...SUMMARY_INITIAL_PAYLOAD.challenge_checkin,
                },
            },
        });
        if (!summaries || 'error' in summaries) {
            return parsedResult.data;
        }

        return { ...parsedResult.data, summaries };
    }

    return parsedResult.data;
}
