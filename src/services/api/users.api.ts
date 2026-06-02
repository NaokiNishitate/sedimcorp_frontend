/**
 * API de usuarios
 */

import { get, post, put, patch, del } from './axios.config';
import { User, UserListFilters, UserActivity, PaginatedResponse } from '@/types';

const BASE_URL = '/api/users';

/**
 * Obtiene lista de usuarios
 */
export const getUsers = async (filters?: UserListFilters): Promise<User[]> => {
    return get<User[]>(`${BASE_URL}/`, filters);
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

/**
 * Actualiza los datos de un usuario (para administradores)
 */
export const updateUserInfo = async (userId: string, data: Partial<User>): Promise<User> => {
    return patch<User>(`${BASE_URL}/${userId}/`, data);
};

/**
 * Crea un usuario (solo para administradores, no loguea)
 */
export const adminCreateUser = async (data: any): Promise<User> => {
    return post<User>(`${BASE_URL}/admin-create/`, data);
};

export const usersAPI = {
    getUsers,
    getUserById,
    updateUser,
    updateUserInfo,
    deleteUser,
    getUserActivities,
    adminCreateUser,
};
