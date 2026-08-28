import { db, usersTable } from '@/infra/db';
import { eq, or, SQL } from 'drizzle-orm';
import { log } from '@/infra/logger';
import { catchError } from '@/infra/db/error';
import { userSchema } from '../entity';

type FindUserByIdentifierArgs = {
    identifier: string; // Can be revenueCatId, email, or numeric ID
};

/**
 * Find user by revenueCatId, email, or numeric ID
 * Tries in order: revenueCatId -> email -> numeric ID
 */
export async function findUserByIdentifier({
    identifier,
}: FindUserByIdentifierArgs) {
    // Try to parse as number first
    const numericId = parseInt(identifier);
    const isNumeric = !isNaN(numericId);

    // Check if it looks like an email
    const isEmail = identifier.includes('@') && identifier.includes('.');

    try {
        // Build query conditions
        const conditions: SQL[] = [];

        // Try by revenueCatId first (most reliable for RevenueCat)
        conditions.push(eq(usersTable.revenueCatId, identifier));

        // Try by email if it looks like an email
        if (isEmail) {
            conditions.push(eq(usersTable.email, identifier));
        }

        // Try by numeric ID if it's a number
        if (isNumeric) {
            conditions.push(eq(usersTable.id, numericId));
        }

        if (conditions.length === 0) {
            return null;
        }

        const result = await db
            .select()
            .from(usersTable)
            .where(or(...conditions))
            .catch((error) => ({ error }));

        if ('error' in result) return catchError(result.error);

        const [user] = result;
        if (!user) return null;

        const parsed = userSchema.safeParse(user);
        if (parsed.error) {
            log.error(`User schema inconsistency. Error: ${parsed.error}`);
            return { error: { code: '-1', message: 'Schema inconsistency' } };
        }

        return parsed.data;
    } catch (error) {
        log.error(`Error finding user by identifier: ${error}`);
        return catchError(error);
    }
}
