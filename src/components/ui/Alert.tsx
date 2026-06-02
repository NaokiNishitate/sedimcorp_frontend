'use client';

import React from 'react';
import { cn } from '@/utils/helpers';
import { AlertCircle, CheckCircle, Info, AlertTriangle, X } from 'lucide-react';

export interface AlertProps {
    variant?: 'info' | 'success' | 'warning' | 'error';
    title?: string;
    children: React.ReactNode;
    icon?: React.ReactNode;
    dismissible?: boolean;
    onDismiss?: () => void;
    className?: string;
}

const variantStyles = {
    info: {
        bg: 'bg-blue-50 dark:bg-blue-900/20',
        border: 'border-blue-200 dark:border-blue-800',
        text: 'text-blue-800 dark:text-blue-300',
        icon: Info,
        iconColor: 'text-blue-500 dark:text-blue-400',
    },
    success: {
        bg: 'bg-green-50 dark:bg-green-900/20',
        border: 'border-green-200 dark:border-green-800',
        text: 'text-green-800 dark:text-green-300',
        icon: CheckCircle,
        iconColor: 'text-green-500 dark:text-green-400',
    },
    warning: {
        bg: 'bg-yellow-50 dark:bg-yellow-900/20',
        border: 'border-yellow-200 dark:border-yellow-800',
        text: 'text-yellow-800 dark:text-yellow-300',
        icon: AlertTriangle,
        iconColor: 'text-yellow-500 dark:text-yellow-400',
    },
    error: {
        bg: 'bg-red-50 dark:bg-red-900/20',
        border: 'border-red-200 dark:border-red-800',
        text: 'text-red-800 dark:text-red-300',
        icon: AlertCircle,
        iconColor: 'text-red-500 dark:text-red-400',
    },
};

export const Alert: React.FC<AlertProps> = ({
    variant = 'info',
    title,
    children,
    icon,
    dismissible = false,
    onDismiss,
    className,
}) => {
    const styles = variantStyles[variant];
    const DefaultIcon = styles.icon;

    return (
        <div
            className={cn(
                'rounded-lg border p-4',
                styles.bg,
                styles.border,
                className
            )}
            role="alert"
        >
            <div className="flex items-start gap-3">
                {icon || <DefaultIcon className={cn('w-5 h-5 flex-shrink-0 mt-0.5', styles.iconColor)} />}
                <div className="flex-1">
                    {title && (
                        <h4 className={cn('text-sm font-semibold mb-1', styles.text)}>
                            {title}
                        </h4>
                    )}
                    <div className={cn('text-sm', styles.text)}>
                        {children}
                    </div>
                </div>
                {dismissible && (
                    <button
                        onClick={onDismiss}
                        className={cn('flex-shrink-0', styles.text, 'hover:opacity-70 transition-opacity')}
                        aria-label="Cerrar"
                    >
                        <X className="w-4 h-4" />
                    </button>
                )}
            </div>
        </div>
    );
};

Alert.displayName = 'Alert';
