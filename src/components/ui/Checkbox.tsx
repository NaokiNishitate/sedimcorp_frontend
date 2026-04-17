'use client';

import React, { forwardRef } from 'react';
import { cn } from '@/utils/helpers';
import { Check } from 'lucide-react';

export interface CheckboxProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'type'> {
    label?: string;
    error?: string;
    helperText?: string;
    indeterminate?: boolean;
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
    ({ label, error, helperText, indeterminate, className, id, ...props }, ref) => {
        const inputId = id || label?.toLowerCase().replace(/\s/g, '-');
        const inputRef = React.useRef<HTMLInputElement>(null);

        React.useEffect(() => {
            if (inputRef.current) {
                inputRef.current.indeterminate = indeterminate || false;
            }
        }, [indeterminate]);

        const combinedRef = (node: HTMLInputElement) => {
            if (typeof ref === 'function') {
                ref(node);
            } else if (ref) {
                ref.current = node;
            }
            if (inputRef) {
                (inputRef as React.MutableRefObject<HTMLInputElement | null>).current = node;
            }
        };

        return (
            <div className="w-full">
                <div className="flex items-start gap-2">
                    <div className="relative flex items-center">
                        <input
                            ref={combinedRef}
                            id={inputId}
                            type="checkbox"
                            className={cn(
                                'w-4 h-4 rounded border-gray-300 text-primary-600 focus:ring-primary-500 focus:ring-offset-2',
                                'disabled:opacity-50 disabled:cursor-not-allowed',
                                error && 'border-red-500',
                                className
                            )}
                            {...props}
                        />
                    </div>
                    {label && (
                        <label
                            htmlFor={inputId}
                            className={cn(
                                'text-sm font-medium cursor-pointer select-none',
                                props.disabled ? 'text-gray-400 cursor-not-allowed' : 'text-gray-700',
                                error && 'text-red-600'
                            )}
                        >
                            {label}
                        </label>
                    )}
                </div>
                {helperText && !error && (
                    <p className="mt-1 text-xs text-gray-500 ml-6">{helperText}</p>
                )}
                {error && (
                    <p className="mt-1 text-xs text-red-500 ml-6">{error}</p>
                )}
            </div>
        );
    }
);

Checkbox.displayName = 'Checkbox';
