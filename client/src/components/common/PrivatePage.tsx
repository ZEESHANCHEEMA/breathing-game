import { useAuth } from '#/contexts/AuthContext';
import { ReactNode, useEffect } from 'react';

type PrivatePage = { children: ReactNode };
export const PrivatePage = ({ children }: PrivatePage) => {
    const { verifyAuth, signOut } = useAuth();

    useEffect(() => {
        verifyAuth()
            .then((isAuthenticated) => {
                if (!isAuthenticated) return signOut();
            })
            .catch(() => signOut());
    }, []);

    return <>{children}</>;
};
