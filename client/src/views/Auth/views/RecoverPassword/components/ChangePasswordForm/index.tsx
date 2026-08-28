import { useState } from 'react';
import { Form, useValidations } from './validations';
import { PasswordField } from './PasswordField';
import { Button } from '#/components/Button';
import { usePostChangePassword } from '#/services/api';
import { useSearchParams } from 'react-router';

export const ChangePasswordForm = () => {
    const [searchParams] = useSearchParams();
    const token = searchParams.get('token') || '';
    const [form, setForm] = useState<Form>({
        password: '',
        confirmPassword: '',
    });
    const { validateForm, validateResponse } = useValidations();
    const postChangePassword = usePostChangePassword();

    const handleSubmit = async () => {
        const validation = validateForm(form);
        if (!validation.success) return;

        await postChangePassword
            .mutateAsync({ token, password: form.password })
            .then((response) => {
                if ('error' in response)
                    return validateResponse({ error: response.error });
                return validateResponse({ status: response.status });
            });
    };

    return (
        <div className="flex w-[350px] items-center gap-[48px] flex-col">
            <div className="flex w-full gap-[16px] flex-col">
                <PasswordField
                    label="New password"
                    placeholder="Enter the new password"
                    initialValue={form.password}
                    onChange={(text) =>
                        setForm((state) => ({
                            ...state,
                            password: text,
                        }))
                    }
                />
                <PasswordField
                    initialValue={form.password}
                    label="Confirm password"
                    placeholder="Confirm the password you entered"
                    onChange={(text) =>
                        setForm((state) => ({
                            ...state,
                            confirmPassword: text,
                        }))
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
                Change password
            </Button>
        </div>
    );
};
