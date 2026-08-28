import { integer, pgTable, serial, timestamp, text } from 'drizzle-orm/pg-core';
import { TableName } from '../types';
import { JOURNAL_ENTRY_MOCK } from '@/domains/journalEntries';
import { usersTable } from './users';

const TABLE_NAME: TableName = 'journal_entries';

export const journalEntriesTable = pgTable(TABLE_NAME, {
    id: serial().primaryKey(),
    title: text().default('').notNull(),
    question: text().default('').notNull(),
    content: text().default('').notNull(),
    order: integer().default(0).notNull(),
    groupId: text().default('').notNull(),
    type: text().default('').notNull(),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
    userId: integer('user_id').references(() => usersTable.id),
});

export type DBRecord = typeof journalEntriesTable.$inferSelect;
export const typeSafeMockDBRecord: DBRecord = JOURNAL_ENTRY_MOCK;
