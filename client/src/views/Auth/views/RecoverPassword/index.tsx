import { BasePage } from '#/components/common/BasePage';
import { ChangePasswordForm } from './components/ChangePasswordForm';

export const RecoverPassword = () => {
    return (
        <BasePage>
            <div className="flex-1 flex items-center justify-center text-white">
                <ChangePasswordForm />
            </div>
        </BasePage>
    );
};
