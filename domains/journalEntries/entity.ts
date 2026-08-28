import * as z from 'zod';

export const journalEntrySchema = z.object({
    id: z.number(),
    title: z.string(),
    question: z.string(),
    content: z.string(),
    order: z.number(),
    groupId: z.string(),
    type: z.string(),
    createdAt: z.date(),
    updatedAt: z.date(),
    userId: z.number().nullable(),
});
export type JournalEntry = z.infer<typeof journalEntrySchema>;
