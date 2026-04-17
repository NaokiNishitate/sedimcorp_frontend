'use client';

import React from 'react';
import { cn } from '@/utils/helpers';
import { User } from 'lucide-react';

export interface AvatarProps {
    src?: string | null;
    alt?: string;
    name?: string;
    size?: 'xs' | 'sm' | 'md' | 'lg' | 'xl';
    className?: string;
    fallback?: React.ReactNode;
}

const sizeClasses = {
    xs: 'w-6 h-6 text-xs',
    sm: 'w-8 h-8 text-sm',
    md: 'w-10 h-10 text-base',
    lg: 'w-12 h-12 text-lg',
    xl: 'w-16 h-16 text-xl',
};

const getInitials = (name: string): string => {
    return name
        .split(' ')
        .map(word => word[0])
        .join('')
        .toUpperCase()
        .slice(0, 2);
};

export const Avatar: React.FC<AvatarProps> = ({
    src,
    alt,
    name,
    size = 'md',
    className,
    fallback,
}) => {
    const [imageError, setImageError] = React.useState(false);

    const initials = name ? getInitials(name) : null;

    if (src && !imageError) {
        return (
            <img
                src={src}
                alt={alt || name || 'Avatar'}
                className={cn('rounded-full object-cover', sizeClasses[size], className)}
                onError={() => setImageError(true)}
            />
        );
    }

    return (
        <div
            className={cn(
                'rounded-full bg-gradient-primary flex items-center justify-center text-white font-semibold',
                sizeClasses[size],
                className
            )}
        >
            {fallback ? (
                fallback
            ) : initials ? (
                <span>{initials}</span>
            ) : (
                <User className="w-1/2 h-1/2" />
            )}
        </div>
    );
};

Avatar.displayName = 'Avatar';
