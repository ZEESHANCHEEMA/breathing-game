import { integer, pgTable, serial, timestamp, json } from 'drizzle-orm/pg-core';
import { TableName } from '../types';
import { STATISTICS_MOCK } from '@/domains/statistics';
import { usersTable } from './users';

const TABLE_NAME: TableName = 'statistics';

export const statisticsTable = pgTable(TABLE_NAME, {
    id: serial().primaryKey(),
    empathyGamePlayCount: integer().notNull().default(0),
    coreFeelingCounts: json()
        .$type<{
            sad: number;
            angry: number;
            scared: number;
            peaceful: number;
            happy: number;
            powerful: number;
        }>()
        .notNull()
        .default({
            sad: 0,
            angry: 0,
            scared: 0,
            peaceful: 0,
            happy: 0,
            powerful: 0,
        }),
    energyLevelCounts: json()
        .$type<{
            PEAK_POSITIVE: number;
            POSITIVE_CALM: number;
            LOW_ENERGY: number;
            STRESSED: number;
            INTENSE_NEGATIVE: number;
            DONT_KNOW: number;
        }>()
        .notNull()
        .default({
            PEAK_POSITIVE: 0,
            POSITIVE_CALM: 0,
            LOW_ENERGY: 0,
            STRESSED: 0,
            INTENSE_NEGATIVE: 0,
            DONT_KNOW: 0,
        }),
    totalScreenTime: integer().notNull().default(0),
    totalDaysOfUsage: integer().notNull().default(0),
    resetDate: timestamp(),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
    userId: integer('user_id').references(() => usersTable.id),
});

export type DBRecord = typeof statisticsTable.$inferSelect;
export const typeSafeMockDBRecord: DBRecord = STATISTICS_MOCK;
