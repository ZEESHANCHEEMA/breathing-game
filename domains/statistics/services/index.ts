import { getOneById } from './getOne';
import { getOneByUserId } from './getOneByUserId';
import { create } from './create';
import { update } from './update';
import { get } from './get';
import { deleteStatistics } from './delete';

export const statisticsServices = {
    getOneById,
    getOneByUserId,
    create,
    update,
    get,
    delete: deleteStatistics,
};
