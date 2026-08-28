import { ClassValue } from 'clsx';
import { HTMLProps, ReactNode } from 'react';
import { Spinner } from './Spinner';
import { cn } from '#/styles';

type Variant = 'primary' | 'secondary';

type ButtonProps = {
    children: ReactNode;
    className?: string;
    buttonProps?: HTMLProps<HTMLButtonElement>;
    type?: 'button' | 'submit' | 'reset';
    variant?: Variant;
    isLoading?: boolean;
};
export const Button = ({
    children,
    className,
    buttonProps,
    type = 'button',
    variant = 'primary',
    isLoading,
}: ButtonProps) => {
    const primaryVariantClassName: ClassValue =
        'bg-white p-[16px] rounded-[8px] flex justify-center';
    const secondaryVariantClassName: ClassValue =
        'bg-white/[20%] p-[16px] rounded-[8px] flex justify-center';
    const variantClasName: Record<Variant, ClassValue> = {
        primary: primaryVariantClassName,
        secondary: secondaryVariantClassName,
    };

    return (
        <button
            {...buttonProps}
            type={type}
            className={cn(
                'relative shadow cursor-pointer',
                buttonProps?.disabled && 'opacity-80 cursor-none',
                variantClasName[variant],
                className,
            )}
        >
            {children}
            <div
                className={cn(
                    'absolute right-5 opacity-0',
                    isLoading && 'opacity-100',
                )}
            >
                <Spinner />
            </div>
        </button>
    );
};
