'use client';

import React from 'react';
import { Certificate } from '@/types';
import { CertificateCard } from './CertificateCard';
import { Spinner } from '@/components/ui/Spinner';
import { Pagination } from '@/components/ui/Pagination';
import { SearchBar } from '@/components/shared/SearchBar';
import { Select } from '@/components/ui/Select';
import { Filter } from 'lucide-react';
import { cn } from '@/utils/helpers';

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
        <div className="space-y-10">
            {/* Barra de búsqueda y filtros */}
            <div className="flex flex-col lg:flex-row gap-6 items-center">
                <div className="flex-1 w-full">
                    <SearchBar
                        onSearch={onSearch}
                        placeholder="Buscar por código, participante o curso..."
                        className="shadow-sm"
                    />
                </div>
                <div className="flex gap-3 w-full lg:w-auto">
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className={cn(
                            "px-6 py-4 rounded-2xl flex items-center justify-center gap-3 transition-all font-black text-xs uppercase tracking-widest flex-1 lg:flex-none border-2",
                            showFilters 
                                ? "bg-navy-900 dark:bg-white text-white dark:text-navy-900 border-navy-900 dark:border-white shadow-xl" 
                                : "bg-white dark:bg-navy-800 text-navy-700 dark:text-gray-300 border-gray-100 dark:border-navy-700 hover:border-primary-500"
                        )}
                    >
                        <Filter className={cn("w-4 h-4", showFilters ? "animate-pulse" : "")} />
                        <span>Filtros</span>
                        {statusFilter && (
                            <div className="w-2 h-2 rounded-full bg-primary-500"></div>
                        )}
                    </button>
                </div>
            </div>

            {/* Panel de filtros */}
            {showFilters && (
                <div className="bg-gray-50/50 dark:bg-navy-800/50 p-8 rounded-[32px] border border-gray-100 dark:border-navy-700/50 animate-fade-in backdrop-blur-sm">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="space-y-2">
                            <label className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest ml-1">Estado del Certificado</label>
                            <Select
                                options={statusOptions}
                                value={statusFilter}
                                onChange={(e) => handleStatusChange(e.target.value)}
                                className="bg-white dark:bg-navy-900 border-none rounded-2xl shadow-sm h-14"
                            />
                        </div>
                    </div>
                </div>
            )}

            {/* Lista de certificados */}
            {certificates.length === 0 ? (
                <div className="text-center py-32 bg-gray-50/50 dark:bg-navy-800/20 rounded-[48px] border-2 border-dashed border-gray-200 dark:border-navy-700/50 transition-colors">
                    <div className="max-w-xs mx-auto space-y-4">
                        <div className="w-20 h-20 bg-gray-100 dark:bg-navy-800 rounded-3xl flex items-center justify-center mx-auto mb-6">
                            <Filter className="w-10 h-10 text-gray-400 dark:text-navy-600" />
                        </div>
                        <h3 className="text-xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">Sin resultados</h3>
                        <p className="text-gray-500 dark:text-navy-500 font-bold text-sm">No pudimos encontrar certificados que coincidan con tus filtros actuales.</p>
                        <button 
                            onClick={() => {
                                handleStatusChange('');
                                onSearch('');
                            }}
                            className="text-primary-500 font-black uppercase text-xs tracking-widest hover:underline pt-4"
                        >
                            Limpiar filtros
                        </button>
                    </div>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
