'use client';

import { useId } from 'react';

interface FormCheckboxProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label: string;
    error?: string;
}

export default function FormCheckbox({ label, error, className = "", ...props }: FormCheckboxProps) {
    const id = useId();

    return (
        <div>
            <div className="flex items-start gap-3 group">
                <div className="relative">
                    <input
                        id={id}
                        type="checkbox"
                        className={`mt-1 w-5 h-5 text-emerald-600 bg-white border-2 rounded-lg focus:ring-4 focus:ring-emerald-500/20 cursor-pointer transition-all duration-300 hover:border-emerald-400 checked:bg-emerald-600 checked:border-emerald-600 ${className}`}
                        {...props}
                    />
                    <div className="absolute inset-0 rounded-lg bg-emerald-500/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                </div>
                <label
                    htmlFor={id}
                    className="text-sm font-semibold text-gray-800 cursor-pointer select-none transition-colors group-hover:text-emerald-700"
                >
                    {label}
                </label>
            </div>
            {error && (
                <p className="text-xs text-red-500 font-medium mt-1 ml-8 animate-pulse">{error}</p>
            )}
        </div>
    );
}
