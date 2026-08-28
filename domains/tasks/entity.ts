import * as z from 'zod';

export const taskSchema = z.object({
    id: z.number(),
    alt_id: z.string(),
    text: z.string(),
    checked: z.boolean(),
    scheduledTo: z.date(),
    createdAt: z.date(),
    updatedAt: z.date(),
    userId: z.number().nullable(),
});
export type Task = z.infer<typeof taskSchema>;
