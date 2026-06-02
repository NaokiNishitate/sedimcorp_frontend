'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/utils/helpers';
import { Eye, EyeOff, AlertCircle } from 'lucide-react';

export interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
    helperText?: string;
    icon?: React.ReactNode;
    rightIcon?: React.ReactNode;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, helperText, icon, rightIcon, className, type, id, ...props }, ref) => {
        const [showPassword, setShowPassword] = React.useState(false);
        const inputId = id || label?.toLowerCase().replace(/\s/g, '-');
        const isPassword = type === 'password';

        return (
            <div className="w-full">
                {label && (
                    <label htmlFor={inputId} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300">
                        {label}
                    </label>
                )}
                <div className="relative">
                    {icon && (
                        <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-gray-400 dark:text-gray-500">
                            {icon}
                        </div>
                    )}
                    <input
                        ref={ref}
                        id={inputId}
                        type={isPassword && showPassword ? 'text' : type}
                        className={cn(
                            'w-full px-4 py-2 border border-gray-300 dark:border-gray-700 rounded-lg',
                            'bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100',
                            'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent',
                            'transition-all duration-300',
                            'disabled:bg-gray-100 dark:disabled:bg-gray-800 disabled:cursor-not-allowed',
                            'placeholder:text-gray-400 dark:placeholder:text-gray-600',
                            icon && 'pl-10',
                            (rightIcon || isPassword) && 'pr-10',
                            error && 'border-red-500 focus:ring-red-500 dark:border-red-500/50',
                            className
                        )}
                        {...props}
                    />
                    {isPassword && (
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute inset-y-0 right-0 pr-3 flex items-center"
                        >
                            {showPassword ? (
                                <EyeOff className="w-5 h-5 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors" />
                            ) : (
                                <Eye className="w-5 h-5 text-gray-400 dark:text-gray-500 hover:text-gray-600 dark:hover:text-gray-300 transition-colors" />
                            )}
                        </button>
                    )}
                    {rightIcon && !isPassword && (
                        <div className="absolute inset-y-0 right-0 pr-3 flex items-center pointer-events-none text-gray-400 dark:text-gray-500">
                            {rightIcon}
                        </div>
                    )}
                </div>
                {error ? (
                    <div className="mt-1 flex items-center gap-1 text-sm text-red-500">
                        <AlertCircle className="w-4 h-4" />
                        <span>{error}</span>
                    </div>
                ) : helperText ? (
                    <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 transition-colors duration-300">{helperText}</p>
                ) : null}
            </div>
        );
    }
);

Input.displayName = 'Input';
