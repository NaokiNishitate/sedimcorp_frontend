'use client';

import React, { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { CourseList } from '@/components/courses/CourseList';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { coursesAPI } from '@/services/api/courses.api';
import { Course, CourseListFilters } from '@/types';
import { useAuth } from '@/hooks/useAuth';
import toast from 'react-hot-toast';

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
    });

    useEffect(() => {
        fetchCourses();
    }, [filters]);

    const fetchCourses = async () => {
        setIsLoading(true);
        try {
            const response = await coursesAPI.getCourses(filters);
            setCourses(response.results);
            setPagination({
                currentPage: filters.page || 1,
                totalPages: Math.ceil(response.count / (filters.page_size || 12)),
                totalItems: response.count,
            });
        } catch (error) {
            toast.error('Error al cargar los cursos');
        } finally {
            setIsLoading(false);
        }
    };

    const handlePageChange = (page: number) => {
        setFilters({ ...filters, page });
        window.scrollTo({ top: 0, behavior: 'smooth' });
    };

    const handleSearch = (query: string) => {
        setFilters({ ...filters, search: query, page: 1 });
    };

    const handleFilterChange = (filter: string, value: any) => {
        setFilters({ ...filters, [filter]: value, page: 1 });
    };

    const handleSortChange = (sort: string) => {
        setFilters({ ...filters, ordering: sort, page: 1 });
    };

    const handleEnroll = (courseId: string) => {
        if (!isAuthenticated) {
            toast.error('Debes iniciar sesión para inscribirte');
            router.push('/login');
            return;
        }
        router.push(`/courses/${courses.find(c => c.id === courseId)?.slug}`);
    };

    return (
        <>
            <Navbar />
            <main className="min-h-screen bg-gray-50">
                {/* Header */}
                <div className="bg-gradient-primary text-white py-16">
                    <div className="container-custom text-center">
                        <h1 className="text-4xl md:text-5xl font-bold mb-4">
                            Nuestros Cursos
                        </h1>
                        <p className="text-lg text-white/80 max-w-2xl mx-auto">
                            Explora nuestra selección de cursos especializados para profesionales
                        </p>
                    </div>
                </div>

                {/* Lista de cursos */}
                <div className="container-custom py-12">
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
            <Footer />
        </>
    );
}
