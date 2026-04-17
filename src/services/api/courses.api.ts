/**
 * API de cursos y eventos
 */

import { get, post } from './axios.config';
import { Course, Category, CourseListFilters, Enrollment, PaginatedResponse } from '@/types';

const BASE_URL = '/api/events';

/**
 * Obtiene lista de cursos
 */
export const getCourses = async (filters?: CourseListFilters): Promise<PaginatedResponse<Course>> => {
    return get<PaginatedResponse<Course>>(`${BASE_URL}/courses/`, filters);
};

/**
 * Obtiene detalle de un curso por slug
 */
export const getCourseBySlug = async (slug: string): Promise<Course> => {
    return get<Course>(`${BASE_URL}/courses/${slug}/`);
};

/**
 * Obtiene categorías de cursos
 */
export const getCategories = async (): Promise<Category[]> => {
    return get<Category[]>(`${BASE_URL}/categories/`);
};

/**
 * Inscribe un usuario en un curso
 */
export const enrollInCourse = async (slug: string): Promise<Enrollment> => {
    return post<Enrollment>(`${BASE_URL}/courses/${slug}/enroll/`);
};

/**
 * Obtiene inscripciones del usuario actual
 */
export const getMyEnrollments = async (): Promise<Enrollment[]> => {
    return get<Enrollment[]>(`/api/events/enrollments/`);
};

/**
 * Califica un curso
 */
export const rateCourse = async (slug: string, rating: number, feedback?: string): Promise<void> => {
    return post<void>(`${BASE_URL}/courses/${slug}/rate/`, { rating, feedback });
};

/**
 * Obtiene cursos destacados
 */
export const getFeaturedCourses = async (limit: number = 6): Promise<Course[]> => {
    return get<Course[]>(`${BASE_URL}/courses/`, { is_featured: true, page_size: limit });
};

/**
 * Crea un curso
 */
export const createCourse = async (data: any): Promise<Course> => {
    return post<Course>(`${BASE_URL}/courses/`, data);
};

/**
 * Actualiza un curso
 */
export const updateCourse = async (slug: string, data: any): Promise<Course> => {
    return post<Course>(`${BASE_URL}/courses/${slug}/`, data); // O patch si es soportado
};

/**
 * Elimina un curso
 */
export const deleteCourse = async (slug: string): Promise<void> => {
    return post<void>(`${BASE_URL}/courses/${slug}/delete/`); // O delete si es soportado
};

export const coursesAPI = {
    getCourses,
    getCourseBySlug,
    getCategories,
    enrollInCourse,
    getMyEnrollments,
    rateCourse,
    getFeaturedCourses,
    createCourse,
    updateCourse,
    deleteCourse,
};
