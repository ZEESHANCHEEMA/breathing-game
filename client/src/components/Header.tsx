import { cn } from '#/styles';
import React, { ReactNode } from 'react';

type HeaderProps = { children: ReactNode; className?: string };
export const Header = ({ children, className }: HeaderProps) => {
    return <header className={cn('p-4 w-full', className)}>{children}</header>;
};
