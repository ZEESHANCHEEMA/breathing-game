import * as z from 'zod';
import {
    STRESS_COMPASS_CATEGORIES,
} from './categories';

export const stressCompassEntrySchema = z.object({
    id: z.number(),
    userId: z.number(),
    day: z.number().min(1).max(28),
    category: z.enum(
        STRESS_COMPASS_CATEGORIES as unknown as [string, ...string[]],
    ),
    whatGaveEnergy: z.string(),
    whatSappedEnergy: z.string(),
    whatDidYouLearn: z.string(),
    energyRating: z.number().min(1).max(10),
    isLocked: z.boolean(),
    createdAt: z.date(),
    updatedAt: z.date(),
});

export type StressCompassEntry = z.infer<typeof stressCompassEntrySchema>;

export const stressCompassEntryCreateSchema = stressCompassEntrySchema.omit({
    id: true,
    createdAt: true,
    updatedAt: true,
    isLocked: true,
});

export type StressCompassEntryCreate = z.infer<
    typeof stressCompassEntryCreateSchema
>;

export const stressCompassEntryUpdateSchema = stressCompassEntrySchema
    .omit({
        id: true,
        userId: true,
        day: true,
        category: true,
        createdAt: true,
        updatedAt: true,
        isLocked: true,
    })
    .partial();

export type StressCompassEntryUpdate = z.infer<
    typeof stressCompassEntryUpdateSchema
>;


