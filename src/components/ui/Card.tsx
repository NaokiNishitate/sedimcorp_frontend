'use client';

import React from 'react';
import { cn } from '@/utils/helpers';

export interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
    variant?: 'default' | 'bordered' | 'elevated';
    padding?: 'none' | 'sm' | 'md' | 'lg';
}

const variantClasses = {
    default: 'bg-white dark:bg-navy-900 rounded-xl shadow-sm',
    bordered: 'bg-white dark:bg-navy-900 rounded-xl border border-gray-200 dark:border-navy-800',
    elevated: 'bg-white dark:bg-navy-900 rounded-xl shadow-lg hover:shadow-xl transition-all',
};

const paddingClasses = {
    none: 'p-0',
    sm: 'p-4',
    md: 'p-6',
    lg: 'p-8',
};

export const Card: React.FC<CardProps> = ({
    children,
    variant = 'default',
    padding = 'md',
    className,
    ...props
}) => {
    return (
        <div
            className={cn(variantClasses[variant], paddingClasses[padding], 'transition-colors duration-300', className)}
            {...props}
        >
            {children}
        </div>
    );
};

export const CardHeader: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
    children,
    className,
    ...props
}) => {
    return (
        <div className={cn('mb-4', className)} {...props}>
            {children}
        </div>
    );
};

export const CardTitle: React.FC<React.HTMLAttributes<HTMLHeadingElement>> = ({
    children,
    className,
    ...props
}) => {
    return (
        <h3 className={cn('text-xl font-bold text-gray-900 dark:text-white transition-colors duration-300', className)} {...props}>
            {children}
        </h3>
    );
};

export const CardDescription: React.FC<React.HTMLAttributes<HTMLParagraphElement>> = ({
    children,
    className,
    ...props
}) => {
    return (
        <p className={cn('text-sm text-gray-500 dark:text-gray-400 mt-1 transition-colors duration-300', className)} {...props}>
            {children}
        </p>
    );
};

export const CardContent: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
    children,
    className,
    ...props
}) => {
    return (
        <div className={cn(className)} {...props}>
            {children}
        </div>
    );
};

export const CardFooter: React.FC<React.HTMLAttributes<HTMLDivElement>> = ({
    children,
    className,
    ...props
}) => {
    return (
        <div className={cn('mt-4 pt-4 border-t border-gray-100 dark:border-gray-800 transition-colors duration-300', className)} {...props}>
            {children}
        </div>
    );
};
