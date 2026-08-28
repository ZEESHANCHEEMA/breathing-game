import { cn } from '#/styles';

type SpinnerProps = {
    className?: string;
};
export const Spinner = ({ className }: SpinnerProps) => {
    return (
        <span
            aria-label="spinner"
            className={cn(
                'inline-block h-4 w-4 animate-spin rounded-[50%] border-4 border-black/15 border-b-transparent',
                className,
            )}
        />
    );
};
