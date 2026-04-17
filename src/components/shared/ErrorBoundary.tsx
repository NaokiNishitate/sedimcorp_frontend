'use client';

import React, { Component, ErrorInfo, ReactNode } from 'react';
import { Button } from '@/components/ui/Button';
import { AlertCircle, RefreshCw } from 'lucide-react';

interface ErrorBoundaryProps {
    children: ReactNode;
    fallback?: ReactNode;
}

interface ErrorBoundaryState {
    hasError: boolean;
    error: Error | null;
}

export class ErrorBoundary extends Component<ErrorBoundaryProps, ErrorBoundaryState> {
    static displayName = 'ErrorBoundary';

    constructor(props: ErrorBoundaryProps) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error): ErrorBoundaryState {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, errorInfo: ErrorInfo): void {
        console.error('ErrorBoundary caught an error:', error, errorInfo);
    }

    handleReset = () => {
        this.setState({ hasError: false, error: null });
        window.location.reload();
    };

    render() {
        if (this.state.hasError) {
            if (this.props.fallback) {
                return this.props.fallback;
            }

            return (
                <div className="min-h-[400px] flex flex-col items-center justify-center text-center p-8">
                    <div className="w-20 h-20 bg-red-100 rounded-full flex items-center justify-center mb-4">
                        <AlertCircle className="w-10 h-10 text-red-600" />
                    </div>
                    <h2 className="text-2xl font-bold text-gray-900 mb-2">
                        Algo salió mal
                    </h2>
                    <p className="text-gray-600 mb-4 max-w-md">
                        Ocurrió un error inesperado. Por favor, intenta recargar la página.
                    </p>
                    {this.state.error && (
                        <pre className="text-xs bg-gray-100 p-3 rounded mb-4 max-w-md overflow-auto">
                            {this.state.error.message}
                        </pre>
                    )}
                    <Button
                        variant="primary"
                        onClick={this.handleReset}
                        leftIcon={<RefreshCw className="w-4 h-4" />}
                    >
                        Recargar página
                    </Button>
                </div>
            );
        }
        
        return this.props.children;
    }
}

