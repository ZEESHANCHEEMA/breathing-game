import * as z from 'zod';

export const summarySchema = z.object({
    id: z.number(),
    challenge_checkin: z.object({
        sunday: z.boolean().nullable(),
        monday: z.boolean().nullable(),
        tuesday: z.boolean().nullable(),
        wednesday: z.boolean().nullable(),
        thursday: z.boolean().nullable(),
        friday: z.boolean().nullable(),
        saturday: z.boolean().nullable(),
    }),
    createdAt: z.date(),
    updatedAt: z.date(),
    userId: z.number().nullable(),
});
export type Summary = z.infer<typeof summarySchema>;
