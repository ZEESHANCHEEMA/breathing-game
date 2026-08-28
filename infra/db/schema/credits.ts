import { integer, pgTable, serial, timestamp } from 'drizzle-orm/pg-core';
import { TableName } from '../types';
import { usersTable } from './users';

const TABLE_NAME: TableName = 'credits';

export const creditsTable = pgTable(TABLE_NAME, {
    id: serial().primaryKey(),
    balance: integer().notNull().default(0),
    totalPurchased: integer().notNull().default(0),
    totalSpent: integer().notNull().default(0),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
    userId: integer('user_id')
        .references(() => usersTable.id)
        .notNull()
        .unique(),
});

export type CreditDBRecord = typeof creditsTable.$inferSelect;
