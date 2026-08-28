import { ReqDataSchema } from '@/server/types';
import { Controller } from '../types';
import z from 'zod';
import { userServices } from '@/domains/users';
import { stressCompassServices } from '@/domains/stressCompass';
import { CHALLENGE_DURATION_DAYS, REVEAL_DAY } from '@/domains/stressCompass/categories';
import { STRESS_COMPASS_CATEGORY_LABELS } from '@/domains/stressCompass/categories';

const dto = {
    params: z.object({ id: z.coerce.number() }),
} satisfies ReqDataSchema;

export const getUserStressCompassReveal: Controller = (route) => {
    return (instance) => {
        instance.get(route, { schema: dto }, async (req, res) => {
            const user = await userServices.getUser({
                id: req.params.id,
            });

            if (!user) return res.status(404).send();
            if ('error' in user) return res.status(500).send();

            const result = await stressCompassServices.getAllForReveal({
                userId: user.id,
            });

            if ('error' in result) return res.status(500).send();

            // Calculate statistics per category
            const categoryStats = result.entries.reduce(
                (acc, entry) => {
                    if (!acc[entry.category]) {
                        acc[entry.category] = {
                            category: entry.category,
                            label: STRESS_COMPASS_CATEGORY_LABELS[entry.category],
                            totalEntries: 0,
                            averageEnergyRating: 0,
                            totalEnergyRating: 0,
                            days: [] as number[],
                        };
                    }
                    acc[entry.category].totalEntries++;
                    acc[entry.category].totalEnergyRating += entry.energyRating;
                    if (!acc[entry.category].days.includes(entry.day)) {
                        acc[entry.category].days.push(entry.day);
                    }
                    return acc;
                },
                {} as Record<
                    string,
                    {
                        category: string;
                        label: string;
                        totalEntries: number;
                        averageEnergyRating: number;
                        totalEnergyRating: number;
                        days: number[];
                    }
                >,
            );

            // Calculate averages
            Object.values(categoryStats).forEach((stat) => {
                stat.averageEnergyRating =
                    stat.totalEntries > 0
                        ? stat.totalEnergyRating / stat.totalEntries
                        : 0;
            });

            return {
                message: `You just completed ${result.totalEntries} reflections — 10 categories × ${CHALLENGE_DURATION_DAYS} days. Here's what your mind, body, and energy have been showing you.`,
                totalEntries: result.totalEntries,
                expectedEntries: result.expectedEntries,
                completionRate: (result.totalEntries / result.expectedEntries) * 100,
                entries: result.entries,
                grouped: result.grouped,
                categoryStats: Object.values(categoryStats),
                revealDay: REVEAL_DAY,
            };
        });
    };
};


