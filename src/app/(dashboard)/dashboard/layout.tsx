'use client';

import React, { useState } from 'react';
import { Sidebar } from '@/components/layout/Sidebar';
import { Header } from '@/components/layout/Header';
import { ProtectedRoute } from '@/components/shared/ProtectedRoute';

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <ProtectedRoute allowedRoles={['PARTICIPANT', 'INSTRUCTOR', 'STAFF']}>
            <div className="min-h-screen bg-gray-50">
                {/* Sidebar para desktop */}
                <div className="hidden lg:block fixed inset-y-0 left-0 z-20">
                    <Sidebar />
                </div>

                {/* Sidebar para mobile (overlay) */}
                {sidebarOpen && (
                    <>
                        <div
                            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
                            onClick={() => setSidebarOpen(false)}
                        />
                        <div className="fixed inset-y-0 left-0 z-40 lg:hidden animate-slide-in-right">
                            <Sidebar onClose={() => setSidebarOpen(false)} />
                        </div>
                    </>
                )}

                {/* Main content */}
                <div className="lg:pl-64">
                    <Header onMenuClick={() => setSidebarOpen(true)} />
                    <main className="p-6">
                        {children}
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
