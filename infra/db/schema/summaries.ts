import { integer, pgTable, serial, timestamp, json } from 'drizzle-orm/pg-core';
import { TableName } from '../types';
import { SUMMARY_MOCK } from '@/domains/summaries';
import { usersTable } from './users';

const TABLE_NAME: TableName = 'summaries';

export const summariesTable = pgTable(TABLE_NAME, {
    id: serial().primaryKey(),
    challenge_checkin: json()
        .$type<{
            sunday: boolean | null;
            monday: boolean | null;
            tuesday: boolean | null;
            wednesday: boolean | null;
            thursday: boolean | null;
            friday: boolean | null;
            saturday: boolean | null;
        }>()
        .notNull()
        .default({
            sunday: null,
            monday: null,
            tuesday: null,
            wednesday: null,
            thursday: null,
            friday: null,
            saturday: null,
        }),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
    userId: integer('user_id').references(() => usersTable.id),
});

export type DBRecord = typeof summariesTable.$inferSelect;
export const typeSafeMockDBRecord: DBRecord = SUMMARY_MOCK;
