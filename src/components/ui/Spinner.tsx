'use client';

import React from 'react';
import { cn } from '@/utils/helpers';

export interface SpinnerProps {
    size?: 'sm' | 'md' | 'lg' | 'xl';
    variant?: 'primary' | 'white' | 'gray';
    className?: string;
}

const sizeClasses = {
    sm: 'w-4 h-4 border-2',
    md: 'w-6 h-6 border-2',
    lg: 'w-8 h-8 border-3',
    xl: 'w-12 h-12 border-4',
};

const variantClasses = {
    primary: 'border-primary-500 border-t-transparent',
    white: 'border-white border-t-transparent',
    gray: 'border-gray-500 border-t-transparent',
};

export const Spinner: React.FC<SpinnerProps> = ({
    size = 'md',
    variant = 'primary',
    className,
}) => {
    return (
        <div
            className={cn(
                'rounded-full animate-spin',
                sizeClasses[size],
                variantClasses[variant],
                className
            )}
        />
    );
};

Spinner.displayName = 'Spinner';
