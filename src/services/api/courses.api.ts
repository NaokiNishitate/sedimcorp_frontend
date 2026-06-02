/**
 * API de cursos y eventos
 */

import { del, get, patch, post } from './axios.config';
import { Course, Category, CourseListFilters, Enrollment, PaginatedResponse } from '@/types';

const BASE_URL = '/api/events';

/**
 * Obtiene lista de cursos
 */
export const getCourses = async (filters?: CourseListFilters): Promise<PaginatedResponse<Course>> => {
    return get<PaginatedResponse<Course>>(`${BASE_URL}/courses/`, filters);
};

/**
 * Obtiene detalle de un curso por slug o ID
 */
export const getCourse = async (idOrSlug: string): Promise<Course> => {
    return get<Course>(`${BASE_URL}/courses/${idOrSlug}/`);
};

/**
 * Obtiene categorías de cursos
 */
export const getCategories = async (): Promise<Category[]> => {
    return get<Category[]>(`${BASE_URL}/categories/`);
};

/**
 * Crea una categoría (solo administradores)
 */
export const createCategory = async (data: Partial<Category>): Promise<Category> => {
    return post<Category>(`${BASE_URL}/categories/`, data);
};

/**
 * Inscribe un usuario en un curso
 */
export const enrollInCourse = async (idOrSlug: string): Promise<Enrollment> => {
    return post<Enrollment>(`${BASE_URL}/courses/${idOrSlug}/enroll/`);
};

/**
 * Obtiene inscripciones del usuario actual
 */
export const getMyEnrollments = async (): Promise<Enrollment[]> => {
    const response = await get<any>(`/api/events/enrollments/`);
    // Si la respuesta es paginada (DRF), devolvemos solo el array de resultados
    if (response && response.results && Array.isArray(response.results)) {
        return response.results;
    }
    // Si ya es un array, lo devolvemos tal cual
    return Array.isArray(response) ? response : [];
};

/**
 * Califica un curso
 */
export const rateCourse = async (idOrSlug: string, rating: number, feedback?: string): Promise<void> => {
    return post<void>(`${BASE_URL}/courses/${idOrSlug}/rate/`, { rating, feedback });
};

/**
 * Obtiene cursos destacados
 */
export const getFeaturedCourses = async (limit: number = 6): Promise<Course[]> => {
    const response = await get<any>(`${BASE_URL}/courses/`, { is_featured: true, page_size: limit });
    // Manejar respuesta paginada
    if (response && response.results && Array.isArray(response.results)) {
        return response.results;
    }
    return Array.isArray(response) ? response : [];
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
export const updateCourse = async (idOrSlug: string, data: any): Promise<Course> => {
    // Usamos patch para actualizaciones parciales si el backend lo soporta
    return patch<Course>(`${BASE_URL}/courses/${idOrSlug}/`, data);
};

/**
 * Elimina un curso
 */
export const deleteCourse = async (idOrSlug: string): Promise<void> => {
    return del<void>(`${BASE_URL}/courses/${idOrSlug}/`);
};

export const coursesAPI = {
    getCourses,
    getCourse,
    getCourseBySlug: getCourse, // Mantener compatibilidad
    getCategories,
    createCategory,
    enrollInCourse,
    getMyEnrollments,
    rateCourse,
    getFeaturedCourses,
    createCourse,
    updateCourse,
    deleteCourse,
};
