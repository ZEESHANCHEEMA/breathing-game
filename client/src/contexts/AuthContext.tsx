import { PAGE } from '#/config/pages';
import React, { createContext, useContext, ReactNode } from 'react';
import { getIsAdmin, getSignInAdmin, getSignOut } from '#/services/api';
import { useAppClientRouting } from './AppClientRoutingContext';

type AuthContextType = {
    verifyAuth: () => Promise<boolean>;
    signIn: (params: {
        apiKey: string;
        onSuccess?: () => void;
        onError?: () => void;
    }) => Promise<void>;
    signOut: () => Promise<void>;
};
const AuthContext = createContext<AuthContextType | null>(null);

type AuthProviderProps = {
    children?: ReactNode;
};
export function AuthProvider({ children }: AuthProviderProps) {
    const { goTo } = useAppClientRouting();

    const verifyAuth = async () => {
        const result = await getIsAdmin();

        if ('error' in result) return false;

        return !!result.success;
    };

    const signIn: AuthContextType['signIn'] = async ({
        apiKey,
        onSuccess = () => {},
        onError = () => {},
    }) => {
        return getSignInAdmin({ api_key: apiKey })
            .then((response) => {
                if ('error' in response || !response.success) {
                    onError();
                    return;
                }
                onSuccess();
                goTo(PAGE.admin.dashboard);
            })
            .catch(() => onError());
    };

    const signOut = async () => {
        await getSignOut().then(() => goTo(PAGE.auth.admin_signin));
    };

    return (
        <AuthContext.Provider
            value={{
                verifyAuth,
                signIn,
                signOut,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth(): AuthContextType {
    const context = useContext(AuthContext);

    if (!context) throw new Error('AuthContext was not provided');

    return context;
}
