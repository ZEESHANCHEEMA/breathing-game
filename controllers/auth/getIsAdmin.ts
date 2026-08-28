import { Controller } from '../types';

export const getIsAdmin: Controller = (route) => {
    return (instance) => {
        instance.get(route, async () => {
            return;
        });
    };
};
