import { StressCompassEntry } from './entity';

export const STRESS_COMPASS_ENTRY_MOCK = {
    id: 0,
    userId: 0,
    day: 1,
    category: 'WORK_CAREER' as const,
    whatGaveEnergy: '',
    whatSappedEnergy: '',
    whatDidYouLearn: '',
    energyRating: 5,
    isLocked: false,
    createdAt: new Date(),
    updatedAt: new Date(),
} satisfies StressCompassEntry;

