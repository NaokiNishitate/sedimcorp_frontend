'use client';

import React from 'react';
import { cn } from '@/utils/helpers';

export interface Column<T> {
    key: keyof T | string;
    title: string;
    width?: string | number;
    align?: 'left' | 'center' | 'right';
    render?: (value: any, record: T, index: number) => React.ReactNode;
    sortable?: boolean;
}

export interface TableProps<T> {
    columns: Column<T>[];
    data: T[];
    loading?: boolean;
    emptyMessage?: string;
    onRowClick?: (record: T, index: number) => void;
    className?: string;
}

export const Table = <T extends Record<string, any>>({
    columns,
    data,
    loading = false,
    emptyMessage = 'No hay datos disponibles',
    onRowClick,
    className,
}: TableProps<T>) => {
    if (loading) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    if (data.length === 0) {
        return (
            <div className="text-center py-12 text-gray-500">
                <p>{emptyMessage}</p>
            </div>
        );
    }

    return (
        <div className={cn('overflow-x-auto transition-colors duration-300', className)}>
            <table className="min-w-full divide-y divide-gray-200 dark:divide-navy-800">
                <thead className="bg-gray-50 dark:bg-navy-950/50">
                    <tr>
                        {columns.map((column, index) => (
                            <th
                                key={index}
                                scope="col"
                                className={cn(
                                    'px-6 py-4 text-[10px] font-black text-gray-400 dark:text-gray-500 uppercase tracking-[0.2em]',
                                    column.align === 'center' && 'text-center',
                                    column.align === 'right' && 'text-right',
                                    column.align === 'left' && 'text-left'
                                )}
                                style={{ width: column.width }}
                            >
                                {column.title}
                            </th>
                        ))}
                    </tr>
                </thead>
                <tbody className="bg-white dark:bg-navy-900 divide-y divide-gray-50 dark:divide-navy-800 transition-colors">
                    {data.map((record, rowIndex) => (
                        <tr
                            key={rowIndex}
                            onClick={() => onRowClick?.(record, rowIndex)}
                            className={cn(
                                onRowClick ? 'cursor-pointer hover:bg-blue-50/50 dark:hover:bg-blue-900/10' : 'hover:bg-gray-50/30 dark:hover:bg-navy-800/20',
                                'transition-all duration-200'
                            )}
                        >
                            {columns.map((column, colIndex) => {
                                const columnKey = column.key as string;
                                const value = columnKey.includes('.')
                                    ? columnKey.split('.').reduce((obj: any, key: string) => obj?.[key], record)
                                    : record[columnKey];

                                return (
                                    <td
                                        key={colIndex}
                                        className={cn(
                                            'px-6 py-5 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300 font-medium',
                                            column.align === 'center' && 'text-center',
                                            column.align === 'right' && 'text-right'
                                        )}
                                    >
                                        {column.render ? column.render(value, record, rowIndex) : value}
                                    </td>
                                );
                            })}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

Table.displayName = 'Table';
