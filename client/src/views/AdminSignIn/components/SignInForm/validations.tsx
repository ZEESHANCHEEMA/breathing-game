import { Toast } from '#/components/Toast';
import { useToast } from '#/contexts/ToastContext';
import { z } from 'zod';

const formSchema = z.object({
    code: z.string({ error: 'Please enter a valid code' }),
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
                    default: 'Invalid code',
                    code: 'Invalid code',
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

    const validateResponse = ({ error }: { error?: boolean }) => {
        if (error) {
            toast({
                options: { type: 'error' },
                content: (
                    <Toast
                        type="error"
                        title="Error on sign in"
                        message="The entered code link is not valid"
                    />
                ),
            });

            return false;
        }

        toast({
            options: { type: 'success' },
            content: (
                <Toast
                    type="success"
                    title="Success"
                    message="You have successfully signed in."
                />
            ),
        });
        return true;
    };

    return { validateForm, validateResponse };
}
