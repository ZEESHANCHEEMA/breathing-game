import { Button } from '#/components/Button';
import { BasePage } from '#/components/common/BasePage';
import { Header } from '#/components/Header';
import { PAGE } from '#/config/pages';
import { useAppClientRouting } from '#/contexts/AppClientRoutingContext';
import { getSignOut } from '#/services/api';
import { DownloadUsersButton } from './components/DownloadUsersButton';

export const AdminDashboard = () => {
    const { goTo } = useAppClientRouting();

    const handleSignOut = async () => {
        await getSignOut().then(() => goTo(PAGE.auth.admin_signin));
    };

    return (
        <BasePage>
            <Header>
                <Button
                    buttonProps={{ onClick: handleSignOut }}
                    className="py-2 bg-white/30 text-white justify-self-end"
                >
                    Sign out
                </Button>
            </Header>
            <div className="flex-1 flex items-center justify-center text-white">
                <div className="flex w-[350px] items-center gap-[48px] flex-col">
                    <DownloadUsersButton />
                </div>
            </div>
        </BasePage>
    );
};
