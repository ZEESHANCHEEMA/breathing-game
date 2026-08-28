import { PrivatePage } from '#/components/common/PrivatePage';
import { PAGE } from '#/config/pages';
import { useAppClientRouting } from '#/contexts/AppClientRoutingContext';
import { AdminDashboard } from '#/views/AdminDashboard';
import { AdminSignIn } from '#/views/AdminSignIn';
import { RecoverPassword } from '#/views/Auth/views/RecoverPassword';
import { Index } from '#/views/Index';
import { ReactNode } from 'react';

type RouterProps = {
    index: ReactNode;
    routes: { route: string; content: ReactNode }[];
};
const Router = ({ index, routes }: RouterProps) => {
    const { route } = useAppClientRouting();
    const content =
        routes.find((item) => item.route === route)?.content || index;

    return <>{content}</>;
};

export const ClientRouter = () => {
    return (
        <Router
            index={<Index />}
            routes={[
                { route: PAGE.index, content: <Index /> },
                {
                    route: PAGE.auth.recover_password,
                    content: <RecoverPassword />,
                },
                {
                    route: PAGE.auth.admin_signin,
                    content: <AdminSignIn />,
                },
                {
                    route: PAGE.admin.dashboard,
                    content: (
                        <PrivatePage>
                            <AdminDashboard />
                        </PrivatePage>
                    ),
                },
            ]}
        />
    );
};
