import { Header } from '#/components/Header';
import { PhobikLogoIcon } from '#/components/icons/PhobikLogoIcon';
import { Main } from '#/components/Main';
import { ReactNode } from 'react';

type BasePageProps = { children: ReactNode };
export const BasePage = ({ children }: BasePageProps) => {
    return (
        <Main className="bg-linear-to-b from-blue-1 to-purple-1 h-screen flex flex-col">
            <Header className="flex justify-center">
                <PhobikLogoIcon className="w-[88px]" />
            </Header>
            {children}
        </Main>
    );
};
