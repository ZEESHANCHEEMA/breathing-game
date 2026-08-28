import { Summary } from './entity';

export const SUMMARY_INITIAL_PAYLOAD: Omit<
    Summary,
    'id' | 'createdAt' | 'updatedAt' | 'userId'
> = {
    challenge_checkin: {
        sunday: null,
        monday: null,
        tuesday: null,
        wednesday: null,
        thursday: null,
        friday: null,
        saturday: null,
    },
};

export const SUMMARY_MOCK: Summary = {
    id: 0,
    createdAt: new Date(),
    updatedAt: new Date(),
    userId: 0,
    ...SUMMARY_INITIAL_PAYLOAD,
};
