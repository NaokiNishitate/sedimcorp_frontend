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
    primary: 'bg-primary-100 text-primary-800 dark:bg-primary-900/30 dark:text-primary-400',
    secondary: 'bg-secondary-100 text-secondary-800 dark:bg-secondary-900/30 dark:text-secondary-400',
    success: 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400',
    danger: 'bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-400',
    warning: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-400',
    info: 'bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-400',
    default: 'bg-gray-100 text-gray-800 dark:bg-gray-800 dark:text-gray-300',
};

const sizeClasses = {
    sm: 'px-2 py-0.5 text-[10px] tracking-wider font-black uppercase',
    md: 'px-2.5 py-0.5 text-xs font-bold',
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
                'inline-flex items-center transition-colors duration-200',
                variantClasses[variant],
                sizeClasses[size],
                rounded ? 'rounded-full' : 'rounded-lg',
                className
            )}
            {...props}
        >
            {dot && (
                <span
                    className={cn(
                        'w-1.5 h-1.5 rounded-full mr-1.5 transition-colors',
                        variant === 'primary' && 'bg-primary-800 dark:bg-primary-400',
                        variant === 'secondary' && 'bg-secondary-800 dark:bg-secondary-400',
                        variant === 'success' && 'bg-green-800 dark:bg-green-400',
                        variant === 'danger' && 'bg-red-800 dark:bg-red-400',
                        variant === 'warning' && 'bg-yellow-800 dark:bg-yellow-400',
                        variant === 'info' && 'bg-blue-800 dark:bg-blue-400',
                        variant === 'default' && 'bg-gray-800 dark:bg-gray-400'
                    )}
                />
            )}
            {children}
        </span>
    );
};

Badge.displayName = 'Badge';
