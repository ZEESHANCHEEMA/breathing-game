import { BasePage } from '#/components/common/BasePage';
import { useAuth } from '#/contexts/AuthContext';
import { useEffect } from 'react';
import { SignInForm } from './components/SignInForm';
import { useAppClientRouting } from '#/contexts/AppClientRoutingContext';
import { PAGE } from '#/config/pages';

export const AdminSignIn = () => {
    const { verifyAuth, signOut } = useAuth();
    const { goTo } = useAppClientRouting();

    useEffect(() => {
        verifyAuth()
            .then((isAuthenticated) => {
                if (isAuthenticated) return goTo(PAGE.admin.dashboard);
            })
            .catch(() => signOut());
    }, []);

    return (
        <BasePage>
            <div className="flex-1 flex items-center justify-center text-white">
                <SignInForm />
            </div>
        </BasePage>
    );
};
