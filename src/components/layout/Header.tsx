'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Bell, Search, Menu } from 'lucide-react';

interface HeaderProps {
    onMenuClick?: () => void;
    title?: string;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, title = 'Dashboard' }) => {
    const { user } = useAuth();

    return (
        <header className="bg-white border-b border-gray-200 sticky top-0 z-30">
            <div className="px-6 py-4">
                <div className="flex items-center justify-between">
                    {/* Left side */}
                    <div className="flex items-center gap-4">
                        <button
                            onClick={onMenuClick}
                            className="lg:hidden p-2 rounded-lg hover:bg-gray-100"
                        >
                            <Menu className="w-5 h-5 text-gray-600" />
                        </button>
                        <h1 className="text-xl font-semibold text-gray-900">{title}</h1>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-4">
                        {/* Search */}
                        <div className="hidden md:flex items-center">
                            <div className="relative">
                                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                                <input
                                    type="text"
                                    placeholder="Buscar..."
                                    className="pl-9 pr-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent w-64"
                                />
                            </div>
                        </div>

                        {/* Notifications */}
                        <button className="relative p-2 rounded-lg hover:bg-gray-100">
                            <Bell className="w-5 h-5 text-gray-600" />
                            <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
                        </button>

                        {/* User */}
                        <div className="flex items-center gap-3">
                            <Avatar src={user?.profile_image} name={user?.full_name} size="sm" />
                            <div className="hidden md:block">
                                <p className="text-sm font-medium text-gray-900">{user?.first_name} {user?.last_name}</p>
                                <p className="text-xs text-gray-500">{user?.user_type}</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

Header.displayName = 'Header';
