import { z } from 'zod';

export const practiceSessionSchema = z.object({
    id: z.number(),
    practiceId: z.number().nullable(),
    duration: z.number(),
    createdAt: z.date(),
    updatedAt: z.date(),
    userId: z.number().nullable(),
});
export type PracticeSession = z.infer<typeof practiceSessionSchema>;
