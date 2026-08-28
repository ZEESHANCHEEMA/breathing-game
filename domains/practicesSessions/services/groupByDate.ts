import { PracticeSession } from '../entity';

export const groupByDate = (exerciseSession: PracticeSession[]) => {
    const resultWithInitialDate = exerciseSession.map((item) => {
        const createdAt = new Date(item.createdAt);
        const date = new Date(
            createdAt.getFullYear(),
            createdAt.getMonth(),
            createdAt.getDate(),
        );
        return { ...item, date: date.toISOString() };
    });

    const groups = Object.entries(
        Object.groupBy(resultWithInitialDate, ({ date }) => date),
    ).map(([date, sessions]) => ({ date, sessions: sessions || [] }));

    return groups;
};
