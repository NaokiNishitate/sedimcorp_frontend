'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/utils/helpers';
import { ChevronDown, AlertCircle } from 'lucide-react';

export interface SelectOption {
    value: string | number;
    label: string;
    disabled?: boolean;
}

export interface SelectProps extends React.SelectHTMLAttributes<HTMLSelectElement> {
    label?: string;
    error?: string;
    options: SelectOption[];
    placeholder?: string;
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
    ({ label, error, options, placeholder, className, id, ...props }, ref) => {
        const selectId = id || label?.toLowerCase().replace(/\s/g, '-');

        return (
            <div className="w-full">
                {label && (
                    <label htmlFor={selectId} className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1 transition-colors duration-300">
                        {label}
                    </label>
                )}
                <div className="relative group flex items-center">
                    <select
                        ref={ref}
                        id={selectId}
                        className={cn(
                            'w-full pl-4 pr-10 py-2.5 appearance-none border border-gray-200 dark:border-gray-800 rounded-xl bg-white dark:bg-gray-900',
                            'focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:border-primary-500',
                            'transition-all duration-300 cursor-pointer font-medium text-gray-700 dark:text-gray-200',
                            'disabled:bg-gray-50 dark:disabled:bg-gray-800 disabled:cursor-not-allowed',
                            error && 'border-rose-500 focus:ring-rose-500/20 focus:border-rose-500',
                            className
                        )}
                        {...props}
                    >
                        {placeholder && (
                            <option value="" disabled className="bg-white dark:bg-gray-900">
                                {placeholder}
                            </option>
                        )}
                        {options.map((option) => (
                            <option 
                                key={option.value} 
                                value={option.value} 
                                disabled={option.disabled} 
                                className="py-2 bg-white dark:bg-gray-900 text-gray-700 dark:text-gray-200"
                            >
                                {option.label}
                            </option>
                        ))}
                    </select>
                    <div className="absolute right-3 flex items-center pointer-events-none transition-transform group-focus-within:rotate-180 duration-300">
                        <ChevronDown className="w-4 h-4 text-gray-400 dark:text-gray-500" />
                    </div>
                </div>
                {error && (
                    <div className="mt-1 flex items-center gap-1 text-sm text-red-500">
                        <AlertCircle className="w-4 h-4" />
                        <span>{error}</span>
                    </div>
                )}
            </div>
        );
    }
);

Select.displayName = 'Select';
