import { getUser } from './getUser';
import { createUser } from './createUser';
import { updateUser } from './updateUser';
import { getUsers } from './getUsers';
import { deleteUser } from './deleteUser';
import { getUserWithAuth } from './getUserWithAuth';
import { createIfNotExists } from './createIfNotExists';
import { getUserWithStatistics } from './getUserWithStatistics';
import { getUserWithSummary } from './getUserWithSummary';
import { findUserByIdentifier } from './findUserByIdentifier';

export const userServices = {
    getUser,
    createUser,
    updateUser,
    getUsers,
    deleteUser,
    getUserWithAuth,
    createIfNotExists,
    getUserWithStatistics,
    getUserWithSummary,
    findUserByIdentifier,
};
