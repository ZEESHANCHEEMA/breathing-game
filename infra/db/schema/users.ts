import { relations } from 'drizzle-orm';
import { integer, pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core';
import { USER_MOCK } from '@/domains/users/mock';
import type { TableName } from '../types';
import { authTable } from './auth';

const TABLE_NAME: TableName = 'users';

export const usersTable = pgTable(TABLE_NAME, {
    id: serial().primaryKey(),
    name: text().default('').notNull(),
    email: text().unique().notNull(),
    dateBirth: timestamp(),
    gender: text(),
    ageRange: text(),
    dailyTimeCommitment: integer(),
    subscriptionStatus: text()
        .$type<'FREE' | 'PREMIUM_MONTHLY' | 'PREMIUM_YEARLY' | 'CANCELLED'>()
        .default('FREE')
        .notNull(),
    subscriptionStartDate: timestamp(),
    subscriptionEndDate: timestamp(),
    revenueCatId: text(),
    lastSubscriptionCheck: timestamp(),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
});

export type UserDBRecord = typeof usersTable.$inferSelect;
export const typesadeMockDBRecord: UserDBRecord = USER_MOCK;

export const authRelations = relations(usersTable, ({ one }) => ({
    auth: one(authTable),
}));
