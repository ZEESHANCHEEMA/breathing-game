import { create } from './create';
import { get } from './get';
import { removeManyByAltId } from './removeManyByAltId';
import { updateByAltId } from './updateByAltId';

export const tasksServices = {
    create,
    get,
    updateByAltId,
    deleteManyByAltId: removeManyByAltId,
};
