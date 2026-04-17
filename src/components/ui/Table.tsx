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
        <div className={cn('overflow-x-auto', className)}>
            <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                    <tr>
                        {columns.map((column, index) => (
                            <th
                                key={index}
                                scope="col"
                                className={cn(
                                    'px-6 py-3 text-xs font-medium text-gray-500 uppercase tracking-wider',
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
                <tbody className="bg-white divide-y divide-gray-200">
                    {data.map((record, rowIndex) => (
                        <tr
                            key={rowIndex}
                            onClick={() => onRowClick?.(record, rowIndex)}
                            className={cn(
                                onRowClick && 'cursor-pointer hover:bg-gray-50',
                                'transition-colors duration-150'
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
                                            'px-6 py-4 whitespace-nowrap text-sm text-gray-900',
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
