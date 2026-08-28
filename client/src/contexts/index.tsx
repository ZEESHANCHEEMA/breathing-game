import { ReactNode } from 'react';
import { AppClientRoutingProvider } from './AppClientRoutingContext';
import { ToastProvider } from './ToastContext';
import { QueryProvider } from './QueryContext';
import { AuthProvider } from './AuthContext';

type AppContextProviderProps = { children: ReactNode };
export function AppContextProvider({ children }: AppContextProviderProps) {
    return (
        <AppClientRoutingProvider>
            <QueryProvider>
                <AuthProvider>
                    <ToastProvider>{children}</ToastProvider>
                </AuthProvider>
            </QueryProvider>
        </AppClientRoutingProvider>
    );
}
