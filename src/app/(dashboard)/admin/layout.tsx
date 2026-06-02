'use client';

import React, { useState } from 'react';
import { AdminSidebar } from '@/components/layout/AdminSidebar';
import { Header } from '@/components/layout/Header';
import { ProtectedRoute } from '@/components/shared/ProtectedRoute';

export default function AdminLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <ProtectedRoute allowedRoles={['ADMIN', 'STAFF']}>
            <div className="min-h-screen bg-gray-50 dark:bg-navy-950 transition-colors duration-300">
                {/* Sidebar para desktop */}
                <div className="hidden lg:block fixed inset-y-0 left-0 z-20">
                    <AdminSidebar />
                </div>

                {/* Sidebar para mobile (overlay) */}
                {sidebarOpen && (
                    <>
                        <div
                            className="fixed inset-0 bg-black bg-opacity-50 z-30 lg:hidden"
                            onClick={() => setSidebarOpen(false)}
                        />
                        <div className="fixed inset-y-0 left-0 z-40 lg:hidden animate-slide-in-right">
                            <AdminSidebar onClose={() => setSidebarOpen(false)} />
                        </div>
                    </>
                )}

                {/* Main content */}
                <div className="lg:pl-72">
                    <Header onMenuClick={() => setSidebarOpen(true)} title="Panel de Administración" />
                    <main className="p-8 md:p-12 max-w-[1600px] mx-auto">
                        {children}
                    </main>
                </div>
            </div>
        </ProtectedRoute>
    );
}
