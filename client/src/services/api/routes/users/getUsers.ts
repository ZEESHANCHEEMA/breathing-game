import { Fetch, catchError } from '@/infra/http';
import { client } from '../../client';
import z from 'zod';
import { useQuery } from '@tanstack/react-query';

const resBodySchema = z.object({
    users: z.array(
        z.object({
            id: z.number(),
            name: z.string(),
            email: z.string(),
            dateBirth: z.string().nullable(),
            gender: z.string().nullable(),
            ageRange: z.string().nullable(),
            createdAt: z.string(),
            updatedAt: z.string(),
        }),
    ),
});
type ResBody = z.infer<typeof resBodySchema>;
export type ListedUser = ResBody['users'][number];

function validateResBodySchema(payload: unknown) {
    const validation = resBodySchema.safeParse(payload);

    const { success, error } = validation;

    if (!success) return { error };

    return { data: validation.data };
}

type Payload = { filter?: { name?: string; email?: string } };
export const getUsers: Fetch<ResBody, Payload> = async (payload) => {
    const searchParams = new URLSearchParams(payload.filter || {});
    const response = await client
        .request({
            path: `/users/?${searchParams}`,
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

export const GET_USERS_QUERY_KEY = 'GET_USERS_QUERY_KEY';

type UseGetUsersArgs = {
    filter?: Payload['filter'];
};
export function useGetUsers({ filter }: UseGetUsersArgs = {}) {
    return useQuery({
        queryKey: [GET_USERS_QUERY_KEY, filter],
        queryFn: async () => getUsers({ filter }),
    });
}
