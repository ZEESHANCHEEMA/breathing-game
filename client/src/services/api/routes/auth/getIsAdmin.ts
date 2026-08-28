import { Fetch, catchError } from '@/infra/http';
import { client } from '../../client';

type ResBody = null;

export const getIsAdmin: Fetch<ResBody> = async () => {
    const response = await client
        .request({
            path: `/auth/is_admin`,
            options: { method: 'GET' },
        })
        .catch((error) => ({ error }));

    if ('error' in response) return catchError(response.error);

    const { status } = response;
    if (status !== 200)
        return {
            success: false,
            status,
            data: null,
            rawRes: response,
        };

    return {
        success: true,
        status,
        data: null,
        rawRes: response,
    };
};
