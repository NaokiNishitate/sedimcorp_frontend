'use client';

import React from 'react';
import { cn } from '@/utils/helpers';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { Button } from './Button';
import { Select } from './Select';

export interface PaginationProps {
    currentPage: number;
    totalPages: number;
    onPageChange: (page: number) => void;
    pageSize?: number;
    onPageSizeChange?: (pageSize: number) => void;
    pageSizeOptions?: number[];
    totalItems?: number;
    className?: string;
}

export const Pagination: React.FC<PaginationProps> = ({
    currentPage,
    totalPages,
    onPageChange,
    pageSize,
    onPageSizeChange,
    pageSizeOptions = [10, 20, 50, 100],
    totalItems,
    className,
}) => {
    const getPageNumbers = React.useMemo(() => {
        const pages: (number | string)[] = [];
        const maxVisible = 5;

        if (totalPages <= maxVisible) {
            for (let i = 1; i <= totalPages; i++) pages.push(i);
        } else {
            if (currentPage <= 3) {
                for (let i = 1; i <= 4; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            } else if (currentPage >= totalPages - 2) {
                pages.push(1);
                pages.push('...');
                for (let i = totalPages - 3; i <= totalPages; i++) pages.push(i);
            } else {
                pages.push(1);
                pages.push('...');
                for (let i = currentPage - 1; i <= currentPage + 1; i++) pages.push(i);
                pages.push('...');
                pages.push(totalPages);
            }
        }

        return pages;
    }, [currentPage, totalPages]);

    const handlePrevious = () => {
        if (currentPage > 1) onPageChange(currentPage - 1);
    };

    const handleNext = () => {
        if (currentPage < totalPages) onPageChange(currentPage + 1);
    };

    if (totalPages <= 1 && !pageSize) return null;

    return (
        <nav
            role="navigation"
            aria-label="Pagination"
            className={cn('flex flex-col sm:flex-row items-center justify-between gap-4', className)}
        >
            <div className="flex items-center gap-2 text-sm text-gray-600">
                {totalItems !== undefined && (
                    <span>Total: {totalItems} items</span>
                )}
                {pageSize && onPageSizeChange && (
                    <div className="flex items-center gap-2">
                        <span>Mostrar</span>
                        <Select
                            value={pageSize}
                            onChange={(e) => onPageSizeChange(Number(e.target.value))}
                            options={pageSizeOptions.map(opt => ({ value: opt, label: opt.toString() }))}
                            className="w-20"
                            aria-label="Items por página"
                        />
                    </div>
                )}
            </div>

            <div className="flex items-center gap-1">
                <Button
                    variant="outline"
                    size="sm"
                    onClick={handlePrevious}
                    disabled={currentPage === 1}
                    leftIcon={<ChevronLeft className="w-4 h-4" />}
                    aria-label="Página anterior"
                >
                    Anterior
                </Button>

                {getPageNumbers.map((page, index) => (
                    <React.Fragment key={`${page}-${index}`}>
                        {typeof page === 'number' ? (
                            <Button
                                variant={page === currentPage ? 'primary' : 'outline'}
                                size="sm"
                                onClick={() => onPageChange(page)}
                                className="min-w-[40px]"
                                aria-label={`Ir a página ${page}`}
                                aria-current={page === currentPage ? 'page' : undefined}
                            >
                                {page}
                            </Button>
                        ) : (
                            <span className="px-2 text-gray-400" aria-hidden="true">{page}</span>
                        )}
                    </React.Fragment>
                ))}

                <Button
                    variant="outline"
                    size="sm"
                    onClick={handleNext}
                    disabled={currentPage === totalPages}
                    rightIcon={<ChevronRight className="w-4 h-4" />}
                    aria-label="Página siguiente"
                >
                    Siguiente
                </Button>
            </div>
        </nav>
    );
};

Pagination.displayName = 'Pagination';
