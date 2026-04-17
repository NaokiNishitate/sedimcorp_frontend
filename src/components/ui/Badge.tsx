'use client';

import React from 'react';
import { cn } from '@/utils/helpers';

export interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
    variant?: 'primary' | 'secondary' | 'success' | 'danger' | 'warning' | 'info' | 'default';
    size?: 'sm' | 'md';
    rounded?: boolean;
    dot?: boolean;
}

const variantClasses = {
    primary: 'bg-primary-100 text-primary-800',
    secondary: 'bg-secondary-100 text-secondary-800',
    success: 'bg-green-100 text-green-800',
    danger: 'bg-red-100 text-red-800',
    warning: 'bg-yellow-100 text-yellow-800',
    info: 'bg-blue-100 text-blue-800',
    default: 'bg-gray-100 text-gray-800',
};

const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-0.5 text-sm',
};

export const Badge: React.FC<BadgeProps> = ({
    children,
    variant = 'default',
    size = 'md',
    rounded = false,
    dot = false,
    className,
    ...props
}) => {
    return (
        <span
            className={cn(
                'inline-flex items-center font-medium',
                variantClasses[variant],
                sizeClasses[size],
                rounded ? 'rounded-full' : 'rounded',
                className
            )}
            {...props}
        >
            {dot && (
                <span
                    className={cn(
                        'w-1.5 h-1.5 rounded-full mr-1.5',
                        variant === 'primary' && 'bg-primary-800',
                        variant === 'secondary' && 'bg-secondary-800',
                        variant === 'success' && 'bg-green-800',
                        variant === 'danger' && 'bg-red-800',
                        variant === 'warning' && 'bg-yellow-800',
                        variant === 'info' && 'bg-blue-800',
                        variant === 'default' && 'bg-gray-800'
                    )}
                />
            )}
            {children}
        </span>
    );
};

Badge.displayName = 'Badge';
