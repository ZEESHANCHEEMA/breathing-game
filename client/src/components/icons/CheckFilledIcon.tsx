import React from 'react';
import { IconSizeContainer } from '#/components/IconSizeContainer';
import { cn } from '#/styles';

type CheckFilledIconProps = {
    className?: string;
    checked?: boolean;
};

export const CheckFilledIcon: React.FC<CheckFilledIconProps> = ({
    className,
    checked = true,
}) => {
    return (
        <IconSizeContainer className={cn('stroke-white fill-black', className)}>
            <svg height="100%" width="100%" viewBox="0 0 24 24">
                <circle cx="12" cy="12" r="12" />
                {checked ? (
                    <path
                        d="M9 12l2 2 4-4"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                ) : (
                    <path
                        d="M15 9l-6 6M9 9l6 6"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                    />
                )}
            </svg>
        </IconSizeContainer>
    );
};
