'use client';

import React from 'react';
import { cn } from '@/utils/helpers';

export interface SwitchProps extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'onChange' | 'size'> {
    checked?: boolean;
    onCheckedChange?: (checked: boolean) => void;
    label?: string;
    description?: string;
    disabled?: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'primary' | 'secondary' | 'success' | 'warning' | 'danger';
}

const sizeClasses = {
    sm: {
        switch: 'w-8 h-4',
        thumb: 'w-3 h-3',
        translate: 'translate-x-4',
    },
    md: {
        switch: 'w-11 h-6',
        thumb: 'w-5 h-5',
        translate: 'translate-x-5',
    },
    lg: {
        switch: 'w-14 h-7',
        thumb: 'w-6 h-6',
        translate: 'translate-x-7',
    },
};

const variantColors = {
    primary: {
        background: 'bg-primary-600',
        focusRing: 'focus:ring-primary-500',
    },
    secondary: {
        background: 'bg-secondary-600',
        focusRing: 'focus:ring-secondary-500',
    },
    success: {
        background: 'bg-green-600',
        focusRing: 'focus:ring-green-500',
    },
    warning: {
        background: 'bg-yellow-600',
        focusRing: 'focus:ring-yellow-500',
    },
    danger: {
        background: 'bg-red-600',
        focusRing: 'focus:ring-red-500',
    },
};

export const Switch: React.FC<SwitchProps> = ({
    checked = false,
    onCheckedChange,
    label,
    description,
    disabled = false,
    size = 'md',
    variant = 'primary',
    className,
    id,
    ...props
}) => {
    const [internalChecked, setInternalChecked] = React.useState(checked);
    const switchId = id || `switch-${Math.random().toString(36).substr(2, 9)}`;
    const sizeConfig = sizeClasses[size];
    const variantConfig = variantColors[variant];

    const isChecked = onCheckedChange ? checked : internalChecked;

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const newChecked = e.target.checked;
        if (onCheckedChange) {
            onCheckedChange(newChecked);
        } else {
            setInternalChecked(newChecked);
        }
    };

    const switchElement = (
        <div className="relative inline-block">
            <input
                type="checkbox"
                id={switchId}
                checked={isChecked}
                onChange={handleChange}
                disabled={disabled}
                className={cn(
                    'sr-only peer',
                    disabled && 'cursor-not-allowed'
                )}
                {...props}
            />
            <label
                htmlFor={switchId}
                className={cn(
                    'relative inline-flex items-center rounded-full cursor-pointer transition-colors duration-200 ease-in-out',
                    sizeConfig.switch,
                    disabled ? 'opacity-50 cursor-not-allowed bg-gray-300' : variantConfig.background,
                    isChecked ? variantConfig.background : 'bg-gray-300',
                    !disabled && 'hover:opacity-90',
                    'focus:outline-none focus:ring-2 focus:ring-offset-2',
                    variantConfig.focusRing,
                    className
                )}
            >
                <span
                    className={cn(
                        'inline-block bg-white rounded-full shadow-lg transform transition-transform duration-200 ease-in-out',
                        sizeConfig.thumb,
                        isChecked ? sizeConfig.translate : 'translate-x-0.5'
                    )}
                />
            </label>
        </div>
    );

    if (!label && !description) {
        return switchElement;
    }

    return (
        <div className="flex items-start gap-3">
            {switchElement}
            {(label || description) && (
                <div className="flex-1">
                    {label && (
                        <label
                            htmlFor={switchId}
                            className={cn(
                                'text-sm font-medium text-gray-900 cursor-pointer',
                                disabled && 'cursor-not-allowed opacity-50'
                            )}
                        >
                            {label}
                        </label>
                    )}
                    {description && (
                        <p className={cn(
                            'text-sm text-gray-500',
                            disabled && 'opacity-50'
                        )}>
                            {description}
                        </p>
                    )}
                </div>
            )}
        </div>
    );
};

Switch.displayName = 'Switch';
