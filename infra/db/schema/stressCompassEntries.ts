import {
    integer,
    pgTable,
    serial,
    timestamp,
    text,
    boolean,
} from 'drizzle-orm/pg-core';
import { TableName } from '../types';
import { STRESS_COMPASS_ENTRY_MOCK } from '@/domains/stressCompass';
import { usersTable } from './users';

const TABLE_NAME: TableName = 'stress_compass_entries';

export const stressCompassEntriesTable = pgTable(TABLE_NAME, {
    id: serial().primaryKey(),
    userId: integer('user_id')
        .references(() => usersTable.id)
        .notNull(),
    day: integer().notNull(), // 1-28
    category: text()
        .notNull()
        .$type<
            | 'WORK_CAREER'
            | 'RELATIONSHIPS_BELONGING'
            | 'MONEY_SECURITY'
            | 'HEALTH_BODY'
            | 'TIME_CONTROL'
            | 'SELF_WORTH_IDENTITY'
            | 'CHANGE_UNCERTAINTY'
            | 'ENVIRONMENT_OVERSTIMULATION'
            | 'FAMILY_RESPONSIBILITY'
            | 'PURPOSE_MEANING'
        >(),
    whatGaveEnergy: text().default('').notNull(),
    whatSappedEnergy: text().default('').notNull(),
    whatDidYouLearn: text().default('').notNull(),
    energyRating: integer().notNull(), // 1-10
    isLocked: boolean().default(false).notNull(),
    createdAt: timestamp().defaultNow().notNull(),
    updatedAt: timestamp().defaultNow().notNull(),
});

export type DBRecord = typeof stressCompassEntriesTable.$inferSelect;
export const typeSafeMockDBRecord: DBRecord = STRESS_COMPASS_ENTRY_MOCK;


