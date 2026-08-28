import React, { createContext, ReactNode, useContext } from 'react';
import {
    ToastContainer,
    toast as toastify,
    ToastOptions,
} from 'react-toastify';

type ToastArgs = { content: ReactNode; options?: ToastOptions };

type ToastContextType = { toast: (params: ToastArgs) => void };
const ToastContext = createContext<ToastContextType | null>(null);

type ToastProviderProps = { children?: ReactNode };
export function ToastProvider({ children }: ToastProviderProps) {
    const toast = ({ content, options }: ToastArgs) => {
        return toastify(content, {
            icon: false,
            hideProgressBar: true,
            closeButton: false,
            // className,
            ...options,
        });
    };

    return (
        <ToastContext.Provider value={{ toast }}>
            <ToastContainer />
            {children}
        </ToastContext.Provider>
    );
}

export function useToast(): ToastContextType {
    const context = useContext(ToastContext);

    if (!context) throw new Error('ToastContext was not provided');

    return context;
}
