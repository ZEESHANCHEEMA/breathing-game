import { Button } from '#/components/Button';
import { GET_USERS_QUERY_KEY, getUsers, ListedUser } from '#/services/api';
import { log } from '@/infra/logger';
import { useQueryClient } from '@tanstack/react-query';
import ExcelJS from 'exceljs';
import { saveAs } from 'file-saver';
import { useState } from 'react';

export const DownloadUsersButton = () => {
    const queryClient = useQueryClient();
    const [isLoading, setIsLoading] = useState(false);

    const createDownloadableSheet = async (items: ListedUser[]) => {
        const workbook = new ExcelJS.Workbook();
        const worksheet = workbook.addWorksheet('Users');

        worksheet.addRow(['name', 'email', 'ageRange', 'gender']);

        items.forEach(({ name, email, ageRange, gender }) => {
            worksheet.addRow([
                name,
                email,
                ageRange || 'null',
                gender || 'null',
            ]);
        });

        const buffer = await workbook.xlsx.writeBuffer();
        const blob = new Blob([buffer], {
            type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
        });
        saveAs(blob, 'users.xlsx');
    };

    const handleClick = async () => {
        setIsLoading(true);
        await queryClient
            .fetchQuery({
                queryKey: [GET_USERS_QUERY_KEY],
                queryFn: () => getUsers({}),
            })
            .then((response) => {
                if ('error' in response) {
                    log.error(`Error in request`);
                    return [];
                }
                return response.data?.users || [];
            })
            .then((users) => createDownloadableSheet(users))
            .catch((error) => {
                log.error(`${error?.message}`);
                return [] as ListedUser[];
            })
            .finally(() => setIsLoading(false));
    };

    return (
        <Button
            isLoading={isLoading}
            className="flex w-full items-center text-purple-1"
            buttonProps={{
                onClick: handleClick,
                disabled: isLoading,
            }}
        >
            Download emails list
        </Button>
    );
};
