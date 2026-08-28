import { Fetch, catchError } from '@/infra/http';
import { useMutation } from '@tanstack/react-query';
import { client } from '../../client';

type Payload = { token: string; password: string };
export const postChangePassword: Fetch<null, Payload> = async (payload) => {
    const response = await client
        .request({
            path: `/auth/change_password?token=${payload.token}`,
            options: {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ password: payload.password }),
            },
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

export function usePostChangePassword() {
    return useMutation({ mutationFn: postChangePassword });
}
