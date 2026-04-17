/**
 * API de usuarios
 */

import { get, post, put, patch, del } from './axios.config';
import { User, UserListFilters, UserActivity, PaginatedResponse } from '@/types';

const BASE_URL = '/api/users';

/**
 * Obtiene lista de usuarios
 */
export const getUsers = async (filters?: UserListFilters): Promise<PaginatedResponse<User>> => {
    return get<PaginatedResponse<User>>(`${BASE_URL}/`, filters);
};

/**
 * Obtiene detalle de un usuario
 */
export const getUserById = async (id: string): Promise<User> => {
    return get<User>(`${BASE_URL}/${id}/`);
};

/**
 * Actualiza un usuario
 */
export const updateUser = async (id: string, data: Partial<User>): Promise<User> => {
    return patch<User>(`${BASE_URL}/${id}/`, data);
};

/**
 * Elimina un usuario (desactiva)
 */
export const deleteUser = async (id: string): Promise<void> => {
    return del<void>(`${BASE_URL}/${id}/`);
};

/**
 * Obtiene actividades de un usuario
 */
export const getUserActivities = async (userId: string, params?: any): Promise<PaginatedResponse<UserActivity>> => {
    return get<PaginatedResponse<UserActivity>>(`${BASE_URL}/${userId}/activities/`, params);
};

export const usersAPI = {
    getUsers,
    getUserById,
    updateUser,
    deleteUser,
    getUserActivities,
};
