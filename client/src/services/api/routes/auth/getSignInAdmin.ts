import { Fetch, catchError } from '@/infra/http';
import { client } from '../../client';
import z from 'zod';

const resBodySchema = z.object({ token: z.string() });
type ResBody = z.infer<typeof resBodySchema>;

function validateResBodySchema(payload: unknown) {
    const validation = resBodySchema.safeParse(payload);

    const { success, error } = validation;

    if (!success) return { error };

    return { data: validation.data };
}

type Payload = { api_key: string };
export const getSignInAdmin: Fetch<ResBody, Payload> = async (payload) => {
    const response = await client
        .request({
            path: `/auth/signin_admin`,
            options: {
                method: 'GET',
                headers: { 'api-key': `${payload.api_key}` },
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

    const resBody = await response.json().catch(() => ({}));

    const { data, error } = validateResBodySchema(resBody);
    if (error) return catchError(error);

    return {
        success: true,
        status,
        data,
        rawRes: response,
    };
};
