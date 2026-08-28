import { create } from './create';
import { get } from './get';
import { getBestDailyStreak } from './getBestDailyStreak';
import { getDailyTime } from './getDailyTime';
import { getPracticesGroups } from './getPracticesGroups';
import { getTimeByPractices } from './getTimeByPractices';
import { groupByDate } from './groupByDate';

export const practicesServices = {
    create,
    get,
    getDailyTime,
    groupByDate,
    getPracticesGroups,
    getBestDailyStreak,
    getTimeByPractices,
};
