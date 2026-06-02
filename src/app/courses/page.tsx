'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import { CourseList } from '@/components/courses/CourseList';
import { coursesAPI } from '@/services/api/courses.api';
import { Course, CourseListFilters } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';
import { BookOpen } from 'lucide-react';

export default function CoursesPage() {
    const router = useRouter();
    const { isAuthenticated } = useAuth();
    const [courses, setCourses] = useState<Course[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [pagination, setPagination] = useState({
        currentPage: 1,
        totalPages: 1,
        totalItems: 0,
    });
    const [filters, setFilters] = useState<CourseListFilters>({
        status: 'PUBLISHED',
        page_size: 12,
        page: 1,
    });

    const fetchCourses = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await coursesAPI.getCourses(filters);
            if (response && response.results) {
                setCourses(response.results);
                setPagination({
                    currentPage: filters.page || 1,
                    totalPages: Math.ceil(response.count / (filters.page_size || 12)),
                    totalItems: response.count,
                });
            }
        } catch (error) {
            console.error('Error fetching courses:', error);
            if (error instanceof Error && error.message !== 'canceled') {
                toast.error('Error al conectar con el servidor');
            }
        } finally {
            setIsLoading(false);
        }
    }, [JSON.stringify(filters)]);

    useEffect(() => {
        fetchCourses();
    }, [fetchCourses]);

    useEffect(() => {
        if (!isLoading) {
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }
    }, [filters.page, isLoading]);

    const handlePageChange = useCallback((page: number) => {
        setFilters(prev => ({ ...prev, page }));
    }, []);

    const handleSearch = useCallback((query: string) => {
        setFilters(prev => ({ ...prev, search: query, page: 1 }));
    }, []);

    const handleFilterChange = useCallback((filter: string, value: any) => {
        setFilters(prev => ({ ...prev, [filter]: value, page: 1 }));
    }, []);

    const handleSortChange = useCallback((sort: string) => {
        setFilters(prev => ({ ...prev, ordering: sort, page: 1 }));
    }, []);

    const handleEnroll = useCallback((courseId: string) => {
        if (!isAuthenticated) {
            toast.error('Debes iniciar sesión para inscribirte');
            router.push('/login');
            return;
        }
        const course = courses.find(c => c.id === courseId);
        if (course) {
            router.push(`/courses/${course.slug}`);
        }
    }, [isAuthenticated, router, courses]);

    return (
        <main className="min-h-screen bg-white dark:bg-navy-950 transition-colors duration-500">
            {/* Hero Section - Estilo Unificado */}
            <div className="relative bg-navy-700 dark:bg-navy-950 text-white py-40 md:py-56 overflow-hidden transition-all duration-700">
                {/* Background Effects - Palette: Cyber Navy & Electric Blue */}
                <div className="absolute inset-0 z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-primary-600/20 dark:bg-primary-500/10 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-primary-400/20 dark:bg-navy-800/40 rounded-full blur-[120px] animate-pulse-slow"></div>
                    <div className="absolute inset-0 bg-[url('/images/grid-pattern.svg')] opacity-[0.03] dark:opacity-[0.07]"></div>
                </div>

                <div className="container-custom text-center relative z-10 animate-fade-in">
                    <div className="inline-flex items-center space-x-3 bg-white/10 dark:bg-primary-500/10 backdrop-blur-md px-6 py-2.5 rounded-full border border-white/20 mb-10 shadow-xl transition-all duration-500">
                        <BookOpen className="w-4 h-4 text-primary-300" />
                        <span className="text-xs font-black tracking-[0.3em] uppercase text-primary-50">Formación Profesional</span>
                    </div>
                    <h1 className="text-6xl md:text-8xl lg:text-9xl font-black mb-10 leading-[0.85] tracking-tighter uppercase">
                        Nuestros <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary-300 via-white to-primary-200 dark:from-primary-400 dark:via-white dark:to-primary-600">Cursos</span>
                    </h1>
                    <p className="text-2xl md:text-3xl text-primary-50/80 dark:text-gray-300 max-w-4xl mx-auto leading-relaxed font-medium transition-colors duration-500">
                        Impulsa tu carrera con programas especializados diseñados por expertos de la industria.
                    </p>
                </div>

                {/* Bottom transition */}
                <div className="absolute bottom-0 left-0 right-0 h-64 bg-gradient-to-t from-white dark:from-navy-950 to-transparent pointer-events-none"></div>
            </div>

            {/* Lista de cursos */}
            <div className="container-custom py-24">
                <CourseList
                    courses={courses}
                    isLoading={isLoading}
                    pagination={pagination}
                    onPageChange={handlePageChange}
                    onSearch={handleSearch}
                    onFilterChange={handleFilterChange}
                    onSortChange={handleSortChange}
                    onEnroll={handleEnroll}
                />
            </div>
        </main>
    );
}
