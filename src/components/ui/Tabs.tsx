'use client';

import React, { useState, createContext, useContext } from 'react';
import { cn } from '@/utils/helpers';

export interface TabItem {
    key: string;
    label: string;
    content: React.ReactNode;
    disabled?: boolean;
    icon?: React.ReactNode;
}

export interface TabsProps {
    tabs: TabItem[];
    defaultActiveKey?: string;
    activeKey?: string;
    onChange?: (key: string) => void;
    variant?: 'default' | 'pills' | 'underline';
    className?: string;
}

interface TabsContextValue {
    activeKey: string;
    setActiveKey: (key: string) => void;
    variant: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabs = () => {
    const context = useContext(TabsContext);
    if (!context) {
        throw new Error('useTabs must be used within Tabs');
    }
    return context;
};

const variantClasses = {
    default: 'border-b border-gray-200 dark:border-navy-800',
    pills: 'space-x-2',
    underline: 'border-b border-gray-200 dark:border-navy-800',
};

const tabButtonClasses = {
    default: {
        active: 'border-primary-500 text-primary-600 dark:text-primary-400 border-b-2 -mb-px',
        inactive: 'border-transparent text-gray-500 dark:text-navy-400 hover:text-gray-700 dark:hover:text-navy-200 hover:border-gray-300 dark:hover:border-navy-700',
    },
    pills: {
        active: 'bg-primary-500 text-white',
        inactive: 'bg-gray-100 dark:bg-navy-800 text-gray-600 dark:text-navy-300 hover:bg-gray-200 dark:hover:bg-navy-700',
    },
    underline: {
        active: 'border-b-2 border-primary-500 text-primary-600 dark:text-primary-400',
        inactive: 'text-gray-500 dark:text-navy-400 hover:text-gray-700 dark:hover:text-navy-200',
    },
};

export const Tabs: React.FC<TabsProps> = ({
    tabs,
    defaultActiveKey,
    activeKey: controlledActiveKey,
    onChange,
    variant = 'default',
    className,
}) => {
    const [internalActiveKey, setInternalActiveKey] = useState(defaultActiveKey || tabs[0]?.key);

    const activeKey = controlledActiveKey !== undefined ? controlledActiveKey : internalActiveKey;

    const handleTabChange = (key: string) => {
        if (controlledActiveKey === undefined) {
            setInternalActiveKey(key);
        }
        onChange?.(key);
    };

    const activeTab = tabs.find(tab => tab.key === activeKey);

    return (
        <TabsContext.Provider value={{ activeKey, setActiveKey: handleTabChange, variant }}>
            <div className={cn('w-full', className)}>
                <div className={cn('flex', variantClasses[variant])}>
                    {tabs.map((tab) => (
                        <button
                            key={tab.key}
                            onClick={() => !tab.disabled && handleTabChange(tab.key)}
                            disabled={tab.disabled}
                            className={cn(
                                'flex items-center gap-2 px-4 py-2 text-sm font-medium transition-all duration-200',
                                'focus:outline-none focus:ring-2 focus:ring-primary-500',
                                tab.disabled && 'opacity-50 cursor-not-allowed',
                                variant === 'pills' && 'rounded-lg',
                                variant === 'underline' && '-mb-px',
                                activeKey === tab.key
                                    ? tabButtonClasses[variant].active
                                    : tabButtonClasses[variant].inactive
                            )}
                        >
                            {tab.icon && <span className="w-4 h-4">{tab.icon}</span>}
                            {tab.label}
                        </button>
                    ))}
                </div>
                <div className="mt-4">
                    {activeTab?.content}
                </div>
            </div>
        </TabsContext.Provider>
    );
};

export const TabPanel: React.FC<{ children: React.ReactNode; tabKey: string }> = ({
    children,
    tabKey,
}) => {
    const { activeKey } = useTabs();

    if (activeKey !== tabKey) return null;

    return <div className="animate-fade-in">{children}</div>;
};

Tabs.displayName = 'Tabs';
TabPanel.displayName = 'TabPanel';
