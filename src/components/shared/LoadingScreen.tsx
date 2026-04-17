'use client';

import React from 'react';
import { Spinner } from '@/components/ui/Spinner';

interface LoadingScreenProps {
    fullScreen?: boolean;
    message?: string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
    fullScreen = true,
    message = 'Cargando...',
}) => {
    const content = (
        <div className="flex flex-col items-center justify-center gap-4">
            <Spinner size="xl" variant="primary" />
            {message && <p className="text-gray-500 animate-pulse">{message}</p>}
        </div>
    );

    if (fullScreen) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-gradient-primary">
                {content}
            </div>
        );
    }

    return <div className="py-12">{content}</div>;
};

LoadingScreen.displayName = 'LoadingScreen';
