'use client';

import React from 'react';
import { CourseCard } from './CourseCard';
import { Course } from '@/types';
import { Spinner } from '@/components/ui/Spinner';
import { Pagination } from '@/components/ui/Pagination';
import { SearchBar } from '@/components/shared/SearchBar';
import { Select } from '@/components/ui/Select';
import { Filter, Grid3x3, List } from 'lucide-react';

interface CourseListProps {
    courses: Course[];
    isLoading: boolean;
    pagination: {
        currentPage: number;
        totalPages: number;
        totalItems: number;
    };
    onPageChange: (page: number) => void;
    onSearch: (query: string) => void;
    onFilterChange: (filter: string, value: any) => void;
    onSortChange: (sort: string) => void;
    onEnroll?: (courseId: string) => void;
}

const sortOptions = [
    { value: '-created_at', label: 'Más recientes' },
    { value: 'created_at', label: 'Más antiguos' },
    { value: '-price', label: 'Mayor precio' },
    { value: 'price', label: 'Menor precio' },
    { value: '-rating_avg', label: 'Mejor calificados' },
    { value: '-enrollment_count', label: 'Más populares' },
];

const difficultyOptions = [
    { value: '', label: 'Todas' },
    { value: 'BASIC', label: 'Básico' },
    { value: 'INTERMEDIATE', label: 'Intermedio' },
    { value: 'ADVANCED', label: 'Avanzado' },
    { value: 'SPECIALIZED', label: 'Especializado' },
];

const modalityOptions = [
    { value: '', label: 'Todas' },
    { value: 'ONLINE', label: 'En línea' },
    { value: 'ONLINE_ASYNC', label: 'En línea (Asíncrono)' },
    { value: 'PRESENTIAL', label: 'Presencial' },
    { value: 'MIXED', label: 'Mixto' },
];

export const CourseList: React.FC<CourseListProps> = ({
    courses,
    isLoading,
    pagination,
    onPageChange,
    onSearch,
    onFilterChange,
    onSortChange,
    onEnroll,
}) => {
    const [viewMode, setViewMode] = React.useState<'grid' | 'list'>('grid');
    const [showFilters, setShowFilters] = React.useState(false);
    const [difficulty, setDifficulty] = React.useState('');
    const [modality, setModality] = React.useState('');
    const [sortBy, setSortBy] = React.useState('-created_at');

    const handleDifficultyChange = (value: string) => {
        setDifficulty(value);
        onFilterChange('difficulty', value || undefined);
    };

    const handleModalityChange = (value: string) => {
        setModality(value);
        onFilterChange('modality', value || undefined);
    };

    const handleSortChange = (value: string) => {
        setSortBy(value);
        onSortChange(value);
    };

    if (isLoading && courses.length === 0) {
        return (
            <div className="flex justify-center items-center py-12">
                <Spinner size="lg" />
            </div>
        );
    }

    return (
        <div className="space-y-6">
            {/* Barra de búsqueda y controles */}
            <div className="flex flex-col sm:flex-row gap-4">
                <div className="flex-1">
                    <SearchBar
                        onSearch={onSearch}
                        placeholder="Buscar cursos por nombre, categoría o instructor..."
                    />
                </div>
                <div className="flex gap-2">
                    <Select
                        options={sortOptions}
                        value={sortBy}
                        onChange={(e) => handleSortChange(e.target.value)}
                        className="w-40"
                    />
                    <button
                        onClick={() => setShowFilters(!showFilters)}
                        className="px-4 py-2 border border-gray-300 rounded-lg flex items-center gap-2 hover:bg-gray-50"
                    >
                        <Filter className="w-4 h-4" />
                        Filtros
                    </button>
                    <div className="flex border border-gray-300 rounded-lg overflow-hidden">
                        <button
                            onClick={() => setViewMode('grid')}
                            className={`p-2 ${viewMode === 'grid' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600'}`}
                        >
                            <Grid3x3 className="w-4 h-4" />
                        </button>
                        <button
                            onClick={() => setViewMode('list')}
                            className={`p-2 ${viewMode === 'list' ? 'bg-primary-500 text-white' : 'bg-white text-gray-600'}`}
                        >
                            <List className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Panel de filtros */}
            {showFilters && (
                <div className="bg-gray-50 p-4 rounded-lg">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <Select
                            label="Dificultad"
                            options={difficultyOptions}
                            value={difficulty}
                            onChange={(e) => handleDifficultyChange(e.target.value)}
                        />
                        <Select
                            label="Modalidad"
                            options={modalityOptions}
                            value={modality}
                            onChange={(e) => handleModalityChange(e.target.value)}
                        />
                    </div>
                </div>
            )}

            {/* Lista de cursos */}
            {courses.length === 0 ? (
                <div className="text-center py-12 bg-gray-50 rounded-lg">
                    <p className="text-gray-500">No se encontraron cursos</p>
                </div>
            ) : viewMode === 'grid' ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {courses.map((course) => (
                        <CourseCard
                            key={course.id}
                            course={course}
                            variant="grid"
                            onEnroll={onEnroll}
                        />
                    ))}
                </div>
            ) : (
                <div className="space-y-4">
                    {courses.map((course) => (
                        <CourseCard
                            key={course.id}
                            course={course}
                            variant="list"
                            onEnroll={onEnroll}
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
                    pageSize={12}
                />
            )}
        </div>
    );
};

CourseList.displayName = 'CourseList';
