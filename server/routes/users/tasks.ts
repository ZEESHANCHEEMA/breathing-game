import { patchUserTaskByAltId } from '@/controllers/users';
import { Server } from '../../types';
import {
    deleteUserTasksByAltId,
    getUserTasks,
    postUserTask,
} from '@/controllers';

const PREFIX = '/:id/tasks';

export function setupUsersTasksRoutes(instance: Server) {
    instance.register(
        (instanceWithPrefix) => {
            instanceWithPrefix.register(postUserTask(`/`));
            instanceWithPrefix.register(getUserTasks(`/`));
            instanceWithPrefix.register(patchUserTaskByAltId(`/`));
            instanceWithPrefix.register(deleteUserTasksByAltId(`/alt_ids`));
        },
        { prefix: PREFIX },
    );
}
