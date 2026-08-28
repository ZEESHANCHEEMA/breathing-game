import { integer, pgTable, serial, timestamp } from 'drizzle-orm/pg-core';
import { TableName } from '../types';
import { PRACTICE_SESSION_MOCK } from '@/domains/practicesSessions';
import { usersTable } from './users';

const TABLE_NAME: TableName = 'practices_sessions';

export const practicesSessionsTable = pgTable(TABLE_NAME, {
    id: serial().primaryKey(),
    duration: integer().notNull().default(0),
    practiceId: integer(),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
    userId: integer('user_id').references(() => usersTable.id),
});

export type DBRecord = typeof practicesSessionsTable.$inferSelect;
export const typeSafeMockDBRecord: DBRecord = PRACTICE_SESSION_MOCK;
