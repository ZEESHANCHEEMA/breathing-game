import { EyePasswordCrossedIcon } from '#/components/icons/EyePasswordCrossedIcon';
import { EyePasswordIcon } from '#/components/icons/EyePasswordIcon';
import { useState } from 'react';

type PasswordFieldProps = {
    initialValue: string;
    label?: string;
    placeholder?: string;
    onChange: (text: string) => void;
};
export const PasswordField = ({
    initialValue,
    label,
    placeholder,
    onChange,
}: PasswordFieldProps) => {
    const [input, setInput] = useState<string>(initialValue);
    const [revealPassword, setRevealPassword] = useState(false);

    const handleChange = (text: string) => {
        setInput(text);
        onChange(text);
    };

    return (
        <div className="flex w-full gap-[8px] flex-col">
            <label>{label || `Password`}</label>
            <div className="h-[3.5rem] flex flex-row items-center rounded-md border border-white/50 bg-white/20 px-[8px]">
                <input
                    className="flex-1 outline-0"
                    type={revealPassword ? 'text' : 'password'}
                    value={input}
                    placeholder={placeholder || 'Enter your password'}
                    onChange={({ target }) => handleChange(target.value)}
                />
                <button onClick={() => setRevealPassword((state) => !state)}>
                    {!revealPassword && <EyePasswordIcon />}
                    {revealPassword && <EyePasswordCrossedIcon />}
                </button>
            </div>
        </div>
    );
};
