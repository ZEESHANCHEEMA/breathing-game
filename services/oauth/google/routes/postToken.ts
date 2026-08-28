import z from 'zod';
import { Fetch } from '@/infra/http';
import { client } from '../client';

const resBodySchema = z.object({
    id_token: z.string(),
    /**
     * Non used fields - optional validation
     */
    access_token: z.string().optional(),
    expires_in: z.number().optional(),
    scope: z.string().optional(),
    token_type: z.string().optional(),
});
type ResBody = z.infer<typeof resBodySchema>;

function validateResBodySchema(payload: unknown) {
    const validation = resBodySchema.safeParse(payload);
    const { success, error } = validation;

    if (!success) return { error };

    return { data: validation.data };
}

type Payload = {
    client_id: string;
    client_secret: string;
    redirect_uri: string;
    grant_type: string;
    code: string;
};
export const postToken: Fetch<ResBody, Payload> = async (payload) => {
    const response = await client
        .request({
            path: `/token`,
            options: {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/x-www-form-urlencoded',
                },
                body: new URLSearchParams({
                    ...payload,
                }),
            },
        })
        .catch((error) => ({ error }));

    if ('error' in response) return { error: response.error };

    const { status } = response;
    if (status !== 200)
        return { success: false, status, data: null, rawRes: response };

    const resBody = await response.json().catch(() => ({}));
    const { data, error } = validateResBodySchema(resBody);
    if (error) return { error };

    return {
        success: true,
        status,
        data,
        rawRes: response,
    };
};
