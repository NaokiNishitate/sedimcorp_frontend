/**
 * Hook para manejar operaciones con cursos
 */

import { useState, useCallback, useEffect } from 'react';
import { coursesAPI } from '@/services/api/courses.api';
import { Course, Category, CourseListFilters, Enrollment } from '@/types';

interface UseCoursesOptions {
    autoFetch?: boolean;
    filters?: CourseListFilters;
}

interface PaginationState {
    count: number;
    next: string | null;
    previous: string | null;
    currentPage: number;
    totalPages: number;
}

export const useCourses = (options: UseCoursesOptions = {}) => {
    const { autoFetch = true, filters: initialFilters = {} } = options;

    const [courses, setCourses] = useState<Course[]>([]);
    const [categories, setCategories] = useState<Category[]>([]);
    const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
    const [enrollments, setEnrollments] = useState<Enrollment[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string | null>(null);
    const [pagination, setPagination] = useState<PaginationState>({
        count: 0,
        next: null,
        previous: null,
        currentPage: 1,
        totalPages: 1,
    });
    const [filters, setFilters] = useState<CourseListFilters>(initialFilters);

    /**
     * Carga lista de cursos
     */
    const fetchCourses = useCallback(async (page = 1) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await coursesAPI.getCourses({
                ...filters,
                page,
            });

            setCourses(response.results);
            setPagination({
                count: response.count,
                next: response.next,
                previous: response.previous,
                currentPage: page,
                totalPages: Math.ceil(response.count / (filters.page_size || 10)),
            });
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al cargar cursos');
            console.error('Error fetching courses:', err);
        } finally {
            setIsLoading(false);
        }
    }, [filters]);

    /**
     * Carga categorías
     */
    const fetchCategories = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await coursesAPI.getCategories();
            setCategories(response);
        } catch (err: any) {
            console.error('Error fetching categories:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Carga detalle de un curso
     */
    const fetchCourseBySlug = useCallback(async (slug: string) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await coursesAPI.getCourseBySlug(slug);
            setSelectedCourse(response);
            return response;
        } catch (err: any) {
            setError(err.response?.data?.message || 'Error al cargar curso');
            console.error('Error fetching course:', err);
            return null;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Inscribe un usuario en un curso
     */
    const enrollInCourse = useCallback(async (slug: string) => {
        setIsLoading(true);
        setError(null);

        try {
            const response = await coursesAPI.enrollInCourse(slug);
            return response;
        } catch (err: any) {
            setError(err.response?.data?.error || 'Error al inscribirse');
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Carga inscripciones del usuario
     */
    const fetchMyEnrollments = useCallback(async () => {
        setIsLoading(true);
        try {
            const response = await coursesAPI.getMyEnrollments();
            setEnrollments(response);
        } catch (err: any) {
            console.error('Error fetching enrollments:', err);
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Califica un curso
     */
    const rateCourse = useCallback(async (slug: string, rating: number, feedback?: string) => {
        setIsLoading(true);
        try {
            const response = await coursesAPI.rateCourse(slug, rating, feedback);
            return response;
        } catch (err: any) {
            console.error('Error rating course:', err);
            throw err;
        } finally {
            setIsLoading(false);
        }
    }, []);

    /**
     * Actualiza filtros
     */
    const updateFilters = useCallback((newFilters: Partial<CourseListFilters>) => {
        setFilters(prev => ({ ...prev, ...newFilters }));
    }, []);

    /**
     * Resetea filtros
     */
    const resetFilters = useCallback(() => {
        setFilters(initialFilters);
    }, [initialFilters]);

    // Efectos automáticos
    useEffect(() => {
        if (autoFetch) {
            fetchCourses();
        }
    }, [autoFetch, fetchCourses]);

    useEffect(() => {
        if (autoFetch) {
            fetchCategories();
        }
    }, [autoFetch, fetchCategories]);

    return {
        courses,
        categories,
        selectedCourse,
        enrollments,
        isLoading,
        error,
        pagination,
        filters,
        fetchCourses,
        fetchCategories,
        fetchCourseBySlug,
        fetchMyEnrollments,
        enrollInCourse,
        rateCourse,
        updateFilters,
        resetFilters,
        setSelectedCourse,
    };
};

export default useCourses;
