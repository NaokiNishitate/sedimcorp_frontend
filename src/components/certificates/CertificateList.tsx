'use client';

import React from 'react';
import { Certificate } from '@/types';
import { CertificateCard } from './CertificateCard';
import { Spinner } from '@/components/ui/Spinner';
import { Pagination } from '@/components/ui/Pagination';
import { SearchBar } from '@/components/shared/SearchBar';
import { Select } from '@/components/ui/Select';
import { Filter } from 'lucide-react';

interface CertificateListProps {
    certificates: Certificate[];
    isLoading: boolean;
    pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
    };
    onPageChange: (page: number) => void;
    onSearch: (query: string) => void;
    onFilterChange: (filter: string, value: any) => void;
    onDownload: (id: string) => void;
    onValidate: (id: string) => void;
}

const statusOptions = [
    { value: '', label: 'Todos' },
    { value: 'GENERATED', label: 'Generados' },
    { value: 'DOWNLOADED', label: 'Descargados' },
    { value: 'VALIDATED', label: 'Validados' },
    { value: 'CANCELLED', label: 'Anulados' },
];

export const CertificateList: React.FC<CertificateListProps> = ({
    certificates,
    isLoading,
    pagination,
    onPageChange,
    onSearch,
    onFilterChange,
    onDownload,
    onValidate,
}) => {
    const [showFilters, setShowFilters] = React.useState(false);
    const [statusFilter, setStatusFilter] = React.useState('');

    const handleStatusChange = (value: string) => {
        setStatusFilter(value);
        onFilterChange('status', value || undefined);
    };

    if (isLoading && certificates.length === 0) {
        return (
            <div className="flex justify-center items-center py-12">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Barra de búsqueda y filtros */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                    <SearchBar
                        onSearch={onSearch}
                        placeholder="Buscar por código, participante o curso..."
                    />
                </div>
                <div className="flex gap-2">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 hover:bg-gray-50"
                    >
                        <Filter className="w-4 h-4" />
                        Filtros
                    </button>
                </div>
            </div>

            {/* Panel de filtros */}
            {showFilters && (
                <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Select
                            label="Estado"
                            options={statusOptions}
                            value={statusFilter}
                            onChange={(e) => handleStatusChange(e.target.value)}
                        />
                    </div>
                </div>
            )}

            {/* Lista de certificados */}
            {certificates.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">No se encontraron certificados</p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {certificates.map((certificate) => (
                        <CertificateCard
                            key={certificate.id}
                            certificate={certificate}
                            onDownload={onDownload}
                            onValidate={onValidate}
                        />
                    ))}
                </div>
            )}

            {/* Paginación */}
            {pagination.totalPages > 1 && (
                <Pagination
                    currentPage={pagination.currentPage}
                    totalPages={pagination.totalPages}
                    onPageChange={onPageChange}
                    totalItems={pagination.totalItems}
                    pageSize={10}
                />
            )}
        </div>
    );
};

CertificateList.displayName = 'CertificateList';
