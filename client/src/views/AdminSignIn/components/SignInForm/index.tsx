import { useState } from 'react';
import { Form, useValidations } from './validations';
import { PasswordField } from '#/components/PasswordField';
import { Button } from '#/components/Button';
import { usePostChangePassword } from '#/services/api';
import { useAuth } from '#/contexts/AuthContext';

export const SignInForm = () => {
    const [form, setForm] = useState<Form>({ code: '' });
    const { validateForm, validateResponse } = useValidations();
    const postChangePassword = usePostChangePassword();
    const { signIn } = useAuth();

    const handleSubmit = async () => {
        const validation = validateForm(form);
        if (!validation.success) return;

        await signIn({
            apiKey: validation.data.code,
            onSuccess: () => validateResponse({}),
            onError: () => validateResponse({ error: true }),
        });
    };

    return (
        <div className="flex w-[350px] items-center gap-[48px] flex-col">
            <div className="flex w-full gap-[16px] flex-col">
                <PasswordField
                    initialValue={form.code}
                    label="Admin code"
                    placeholder="Please enter the admin code"
                    onChange={(text) =>
                        setForm((state) => ({ ...state, code: text }))
                    }
                />
            </div>
            <Button
                isLoading={postChangePassword.isPending}
                className="flex w-full items-center text-purple-1"
                buttonProps={{
                    onClick: handleSubmit,
                    disabled: postChangePassword.isPending,
                }}
            >
                Sign In
            </Button>
        </div>
    );
};
