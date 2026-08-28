import {
    integer,
    pgTable,
    serial,
    timestamp,
    text,
    json,
} from 'drizzle-orm/pg-core';
import { TableName } from '../types';
import { usersTable } from './users';

const TABLE_NAME: TableName = 'credit_transactions';

export const creditTransactionsTable = pgTable(TABLE_NAME, {
    id: serial().primaryKey(),
    amount: integer().notNull(), // Can be negative for deductions
    type: text()
        .$type<'PURCHASE' | 'DEDUCTION' | 'BONUS' | 'REFUND'>()
        .notNull(),
    featureType: text().$type<
        | 'DAILY_AFFIRMATION'
        | 'BREATHING_EXERCISE'
        | 'MYSTERY_CHALLENGE'
        | 'OTHER'
        | null
    >(),
    packageType: text().$type<
        | 'STARTER_PACK'
        | 'VALUE_PACK'
        | 'GROWTH_PACK'
        | 'SUBSCRIPTION_BONUS'
        | null
    >(),
    metadata: json().$type<{
        description?: string;
        previousBalance?: number;
        newBalance?: number;
        [key: string]: string | number | boolean | null | undefined;
    }>(),
    createdAt: timestamp().defaultNow().notNull(),
    userId: integer('user_id')
        .references(() => usersTable.id)
        .notNull(),
});

export type CreditTransactionDBRecord =
    typeof creditTransactionsTable.$inferSelect;
