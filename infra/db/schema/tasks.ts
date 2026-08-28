import {
    integer,
    pgTable,
    serial,
    timestamp,
    text,
    boolean,
} from 'drizzle-orm/pg-core';
import { TableName } from '../types';
import { TASK_MOCK } from '@/domains/tasks';
import { usersTable } from './users';

const TABLE_NAME: TableName = 'tasks';

export const tasksTable = pgTable(TABLE_NAME, {
    id: serial().primaryKey(),
    alt_id: text().default('').notNull(),
    text: text().default('').notNull(),
    checked: boolean().default(false).notNull(),
    scheduledTo: timestamp().defaultNow().notNull(),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
    userId: integer('user_id').references(() => usersTable.id),
});

export type DBRecord = typeof tasksTable.$inferSelect;
export const typeSafeMockDBRecord: DBRecord = TASK_MOCK;
