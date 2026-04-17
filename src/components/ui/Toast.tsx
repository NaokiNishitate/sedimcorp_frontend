'use client';

import React, { useEffect } from 'react';
import { cn } from '@/utils/helpers';
import { X, CheckCircle, AlertCircle, Info, AlertTriangle } from 'lucide-react';

export type ToastType = 'success' | 'error' | 'warning' | 'info';

export interface ToastProps {
    id: string;
    type: ToastType;
    title?: string;
    message: string;
    duration?: number;
    onClose: (id: string) => void;
}

const typeConfig: Record<ToastType, {
    icon: React.ElementType;
    bgColor: string;
    borderColor: string;
    textColor: string;
    iconColor: string;
}> = {
    success: {
        icon: CheckCircle,
        bgColor: 'bg-green-50',
        borderColor: 'border-green-400',
        textColor: 'text-green-800',
        iconColor: 'text-green-400',
    },
    error: {
        icon: AlertCircle,
        bgColor: 'bg-red-50',
        borderColor: 'border-red-400',
        textColor: 'text-red-800',
        iconColor: 'text-red-400',
    },
    warning: {
        icon: AlertTriangle,
        bgColor: 'bg-yellow-50',
        borderColor: 'border-yellow-400',
        textColor: 'text-yellow-800',
        iconColor: 'text-yellow-400',
    },
    info: {
        icon: Info,
        bgColor: 'bg-blue-50',
        borderColor: 'border-blue-400',
        textColor: 'text-blue-800',
        iconColor: 'text-blue-400',
    },
};

export const Toast: React.FC<ToastProps> = ({
    id,
    type,
    title,
    message,
    duration = 5000,
    onClose,
}) => {
    const config = typeConfig[type];
    const Icon = config.icon;

    useEffect(() => {
        const timer = setTimeout(() => {
            onClose(id);
        }, duration);

        return () => clearTimeout(timer);
    }, [id, duration, onClose]);

    return (
        <div
            className={cn(
                'w-full max-w-sm rounded-lg shadow-lg border pointer-events-auto animate-slide-in-right',
                config.bgColor,
                config.borderColor
            )}
            role="alert"
        >
            <div className="p-4">
                <div className="flex items-start">
                    <div className="flex-shrink-0">
                        <Icon className={cn('w-5 h-5', config.iconColor)} />
                    </div>
                    <div className="ml-3 flex-1">
                        {title && (
                            <p className={cn('text-sm font-medium', config.textColor)}>
                                {title}
                            </p>
                        )}
                        <p className={cn('text-sm', config.textColor, !title && 'mt-0')}>
                            {message}
                        </p>
                    </div>
                    <div className="ml-4 flex-shrink-0">
                        <button
                            onClick={() => onClose(id)}
                            className={cn(
                                'rounded-md focus:outline-none focus:ring-2',
                                config.textColor,
                                'hover:opacity-75'
                            )}
                        >
                            <X className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

Toast.displayName = 'Toast';
