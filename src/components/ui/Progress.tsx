'use client';

import React from 'react';
import { cn } from '@/utils/helpers';

export interface ProgressProps {
    value: number;
    max?: number;
    showLabel?: boolean;
    size?: 'sm' | 'md' | 'lg';
    variant?: 'primary' | 'success' | 'warning' | 'danger';
    label?: string;
    className?: string;
}

const sizeClasses = {
    sm: 'h-1.5',
    md: 'h-2.5',
    lg: 'h-4',
};

const variantClasses = {
    primary: 'bg-primary-500',
    success: 'bg-green-500',
    warning: 'bg-yellow-500',
    danger: 'bg-red-500',
};

export const Progress: React.FC<ProgressProps> = ({
    value,
    max = 100,
    showLabel = false,
    size = 'md',
    variant = 'primary',
    label,
    className,
}) => {
    const percentage = Math.min(100, Math.max(0, (value / max) * 100));

    return (
        <div className={cn('w-full', className)}>
            {showLabel && (
                <div className="flex justify-between items-center mb-1">
                    {label && <span className="text-sm text-gray-600">{label}</span>}
                    <span className="text-sm font-medium text-gray-700">{Math.round(percentage)}%</span>
                </div>
            )}
            <div
                className={cn(
                    'w-full bg-gray-200 rounded-full overflow-hidden',
                    sizeClasses[size]
                )}
            >
                <div
                    className={cn(
                        'rounded-full transition-all duration-300 ease-out',
                        variantClasses[variant],
                        sizeClasses[size]
                    )}
                    style={{ width: `${percentage}%` }}
                />
            </div>
        </div>
    );
};

Progress.displayName = 'Progress';
