export function getDailyStreak(
    daysWithDates: { date: Date; isPlaceholder: boolean }[],
) {
    let bestStreak = 0;
    let currentStreak = 0;

    for (let i = 0; i < daysWithDates.length; i++) {
        currentStreak = daysWithDates[i]?.isPlaceholder ? 0 : currentStreak + 1;
        bestStreak = Math.max(bestStreak, currentStreak);
    }

    return bestStreak;
}
