import { cn } from '#/styles';
import { CheckFilledIcon } from '#/components/icons/CheckFilledIcon';
import { ErrorIcon } from '#/components/icons/ErrorIcon';
import { WarningIcon } from '#/components/icons/WarningIcon';

type ToastType = 'success' | 'info' | 'error';

type ToastProps = { type: ToastType; title: string; message: string };
export const Toast = ({ type, title, message }: ToastProps) => {
    return (
        <div className="flex flex-row gap-[8px] overflow-hidden rounded-md w-full">
            <div className="flex items-center justify-center">
                {type === 'success' && (
                    <CheckFilledIcon className="fill-green-1" />
                )}
                {type === 'info' && <WarningIcon className="fill-yellow-1" />}
                {type === 'error' && <ErrorIcon className="fill-red-2" />}
            </div>
            <div className="flex w-[90%] gap-[4px] flex-col">
                <div
                    className={cn(
                        'text-sm truncate font-semibold',
                        type === 'success' && 'text-green-1',
                        type === 'info' && 'text-yellow-1',
                        type === 'error' && 'text-red-2',
                    )}
                >
                    {title}
                </div>
                <div className="text-xs line-clamp-2 text-black/50">
                    {message}
                </div>
            </div>
        </div>
    );
};
