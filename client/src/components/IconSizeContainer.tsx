import { cn } from '#/styles';
import { ReactNode } from 'react';

type IconSizeContainerProps = {
    children: ReactNode;
    className?: string;
};
export const IconSizeContainer = ({
    children,
    className,
}: IconSizeContainerProps) => {
    return (
        <div className={cn('aspect-square w-[24px]', className)}>
            {children}
        </div>
    );
};
