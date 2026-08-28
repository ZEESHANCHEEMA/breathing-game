import { getOneByUserId } from './getOneByUserId';
import { create } from './create';
import { update } from './update';
import { createIfNotExists } from './createIfNotExists';

export const summariesServices = {
    getOneByUserId,
    create,
    update,
    createIfNotExists,
};
