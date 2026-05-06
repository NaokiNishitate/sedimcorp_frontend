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
        <main className="min-h-screen bg-white">
            {/* Hero Section */}
            <div className="relative bg-gradient-to-br from-[#2c3c5f] via-[#3a4d6f] to-[#4375b9] text-white py-32 md:py-48 overflow-hidden">
                {/* Grid Pattern Background */}
                <div className="absolute inset-0 opacity-10">
                    <svg className="w-full h-full" xmlns="http://www.w3.org/2000/svg">
                        <defs>
                            <pattern
                                id="grid-courses"
                                width="40"
                                height="40"
                                patternUnits="userSpaceOnUse"
                            >
                                <path
                                    d="M 40 0 L 0 0 0 40"
                                    fill="none"
                                    stroke="white"
                                    strokeWidth="0.5"
                                />
                            </pattern>
                        </defs>
                        <rect width="100%" height="100%" fill="url(#grid-courses)" />
                    </svg>
                </div>

                {/* Blur Decorative Elements */}
                <div className="absolute top-10 right-0 w-80 h-80 bg-[#4375b9] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>
                <div className="absolute bottom-10 left-0 w-80 h-80 bg-[#2c3c5f] rounded-full blur-[120px] opacity-20 animate-pulse-slow"></div>

                <div className="container-custom text-center relative z-10 animate-fade-in">
                    <div className="inline-flex items-center space-x-2 bg-white/10 backdrop-blur-sm px-4 py-2 rounded-full border border-white/20 mb-8">
                        <BookOpen className="w-4 h-4 text-blue-300" />
                        <span className="text-sm font-medium tracking-widest uppercase">Formación Profesional</span>
                    </div>
                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black mb-8 leading-tight tracking-tight">
                        Nuestros <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-blue-200">Cursos</span>
                    </h1>
                    <p className="text-xl md:text-2xl text-blue-100/80 max-w-3xl mx-auto leading-relaxed font-medium">
                        Impulsa tu carrera con programas especializados diseñados por expertos de la industria.
                    </p>
                </div>
            </div>

            {/* Lista de cursos */}
            <div className="container-custom py-16">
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
