import React, { FC, ReactNode } from 'react';

type MainProps = {
    children: ReactNode;
    className?: string;
};
export const Main: FC<MainProps> = ({ children, className }) => {
    return <main className={className}>{children}</main>;
};
