import { Toast } from '#/components/Toast';
import { useToast } from '#/contexts/ToastContext';
import { z } from 'zod';

const passwordSchema = z
    .string()
    .min(12, 'Password must be at least 12 characters.')
    .max(30, 'Password must be at most 30 characters.')
    .refine(
        (val) => /[A-Z]/.test(val),
        'Password must contain at least one uppercase letter.',
    )
    .refine(
        (val) => /[a-z]/.test(val),
        'Password must contain at least one lowercase letter.',
    )
    .refine(
        (val) => /[0-9]/.test(val),
        'Password must contain at least one number.',
    )
    .refine(
        (val) => /[!@#$%^&*+-]/.test(val),
        'Password must contain at least one special character: @, #, $, %, ^, &, *, +, -',
    )
    .refine((val) => !/\s/.test(val), 'Password cannot contain spaces.');
const formSchema = z
    .object({
        password: passwordSchema,
        confirmPassword: z.string(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        path: ['confirmPassword'],
        message: 'Passwords do not match.',
    });
export type Form = z.infer<typeof formSchema>;

export function useValidations() {
    const { toast } = useToast();

    const validateForm = (payload: unknown) => {
        const validation = formSchema.safeParse(payload);

        if (validation.success)
            return { success: validation.success, data: validation.data };

        const errorsMessages = validation.error.issues.map(
            ({ path, message }) => {
                const field = path[0]?.toString() || 'default';
                const title: Record<string, string> = {
                    default: 'Invalid values',
                    password: 'Invalid password',
                    confirmPassword: 'Invalid password confirmation',
                };
                return { title: title[field] || '', message };
            },
        );
        const nextError = errorsMessages[0] || { title: '', message: '' };
        toast({
            options: { type: 'error' },
            content: (
                <Toast
                    type="error"
                    title={nextError.title}
                    message={nextError.message}
                />
            ),
        });

        return { success: validation.success, errors: errorsMessages };
    };

    const validateResponse = ({
        error,
        status,
    }: {
        error?: unknown;
        status?: number;
    }) => {
        if (status === 403) {
            return toast({
                options: { type: 'error' },
                content: (
                    <Toast
                        type="error"
                        title="Invalid token"
                        message="The reset link is not valid. Please generate a new one"
                    />
                ),
            });
        }

        if (error || status !== 200) {
            return toast({
                options: { type: 'error' },
                content: (
                    <Toast
                        type="error"
                        title="Error reseting password"
                        message="Something happened while reseting your password. Please try again later."
                    />
                ),
            });
        }

        return toast({
            options: { type: 'success' },
            content: (
                <Toast
                    type="success"
                    title="Password reset"
                    message="Go back to the app and sign in with the new password"
                />
            ),
        });
    };

    return { validateForm, validateResponse };
}
