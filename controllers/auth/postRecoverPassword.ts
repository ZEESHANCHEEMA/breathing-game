import { Controller } from '../types';
import { ReqDataSchema } from '@/server/types';
import z from 'zod';
import { authServices } from '@/domains/auth';
import { userServices } from '@/domains/users';
import { env } from '@/infra/env';
import { client } from '@/services/mail';
import { log } from '@/infra/logger';

const dto = {
    body: z.object({ email: z.string() }),
} satisfies ReqDataSchema;

export const postRecoverPassword: Controller = (route) => {
    return (instance) => {
        instance.post(route, { schema: dto }, async (req, res) => {
            const { email } = req.body;
            const result = await userServices.getUserWithAuth({
                identifier: { email },
            });

            if (!result || 'error' in result) return res.status(404).send();

            const token = await authServices.buildToken({
                subject: `${result.users.id}`,
                payload: { name: result.users.name },
                expirationTime: '30min',
            });
            const recoveryUrl = `${env.BASE_URL}/client?route=auth_recover_password&token=${token}`;

            client
                .sendMail({
                    from: '"Phobik developer" <developer@phobikapp.com>',
                    to: email,
                    subject: 'Password recovery',
                    html: `
                    <p style=''>Please access the following link to recover your password: ${recoveryUrl}</p>
                `,
                })
                .catch((error) => {
                    log.error(
                        `Error sending recover password email. Error: ${error}`,
                    );
                });

            return res.send();
        });
    };
};
