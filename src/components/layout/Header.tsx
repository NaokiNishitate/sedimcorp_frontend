'use client';

import React from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Bell, Search, Menu } from 'lucide-react';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

interface HeaderProps {
    onMenuClick?: () => void;
    title?: string;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick, title = 'Dashboard' }) => {
    const { user } = useAuth();

    return (
        <header className="bg-white/80 dark:bg-navy-900/80 backdrop-blur-md border-b border-gray-100 dark:border-navy-800 sticky top-0 z-30 transition-colors duration-300">
            <div className="px-8 py-4">
                <div className="flex items-center justify-between">
                    {/* Left side */}
                    <div className="flex items-center gap-6">
                        <button
                            onClick={onMenuClick}
                            className="lg:hidden p-2 rounded-xl hover:bg-gray-50 dark:hover:bg-navy-800 border border-gray-100 dark:border-navy-700 transition-colors"
                        >
                            <Menu className="w-5 h-5 text-navy-700 dark:text-gray-300" />
                        </button>
                        <h1 className="text-xl font-black text-navy-700 dark:text-white tracking-tighter uppercase transition-colors">{title}</h1>
                    </div>

                    {/* Right side */}
                    <div className="flex items-center gap-6">
                        {/* Search */}
                        <div className="hidden md:flex items-center">
                            <div className="relative group">
                                <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                                <input
                                    type="text"
                                    placeholder="Buscar en el sistema..."
                                    className="pl-11 pr-6 py-2.5 bg-gray-50 dark:bg-navy-800/50 border border-transparent dark:border-navy-700 rounded-2xl text-sm font-medium focus:outline-none focus:bg-white dark:focus:bg-navy-800 focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all w-72 dark:text-gray-200"
                                />
                            </div>
                        </div>

                        {/* Theme Toggle */}
                        <ThemeToggle />

                        {/* Notifications */}
                        <button className="relative p-2.5 rounded-2xl hover:bg-gray-50 dark:hover:bg-navy-800 border border-transparent hover:border-gray-100 dark:hover:border-navy-700 transition-all group">
                            <Bell className="w-5 h-5 text-navy-700 dark:text-gray-300 group-hover:scale-110 transition-all" />
                            <span className="absolute top-2.5 right-2.5 w-2 h-2 bg-blue-600 rounded-full ring-2 ring-white dark:ring-navy-900"></span>
                        </button>

                        {/* User */}
                        <div className="flex items-center gap-4 pl-6 border-l border-gray-100 dark:border-navy-800 transition-colors">
                            <div className="hidden md:block text-right">
                                <p className="text-sm font-black text-navy-700 dark:text-white leading-none transition-colors">{user?.first_name} {user?.last_name}</p>
                                <p className="text-[10px] font-black text-blue-600 dark:text-blue-400 uppercase tracking-widest mt-1 transition-colors">{user?.user_type}</p>
                            </div>
                            <div className="relative group">
                                <div className="p-0.5 rounded-2xl bg-gradient-to-tr from-blue-600 to-blue-400">
                                    <Avatar 
                                        src={user?.profile_image} 
                                        name={user?.full_name} 
                                        size="md" 
                                        className="border-2 border-white rounded-[14px]"
                                    />
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </header>
    );
};

Header.displayName = 'Header';
