import { JWT_COOKIE_NAME } from '@/domains/auth';
import { Controller } from '../types';

export const getSignOut: Controller = (route) => {
    return (instance) => {
        instance.get(route, async (_, res) => {
            return res.clearCookie(JWT_COOKIE_NAME).send();
        });
    };
};
