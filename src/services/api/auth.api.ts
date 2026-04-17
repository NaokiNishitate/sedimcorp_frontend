/**
 * API de autenticación
 */

import { get, patch, post } from './axios.config';
import {
    LoginRequest,
    LoginResponse,
    RegisterRequest,
    RegisterResponse,
    ChangePasswordRequest,
    ResetPasswordRequest,
    ResetPasswordConfirmRequest,
    User,
} from '@/types';

const BASE_URL = '/api/auth';

/**
 * Inicia sesión con email y contraseña
 */
export const loginAPI = async (email: string, password: string): Promise<LoginResponse> => {
    return post<LoginResponse>('/api/users/login/', { email, password });
};

/**
 * Refresca el token de acceso
 */
export const refreshTokenAPI = async (refresh: string): Promise<{ access: string }> => {
    return post<{ access: string }>(`${BASE_URL}/token/refresh/`, { refresh });
};

/**
 * Verifica un token
 */
export const verifyTokenAPI = async (token: string): Promise<{ valid: boolean }> => {
    return post<{ valid: boolean }>(`${BASE_URL}/token/verify/`, { token });
};

/**
 * Registra un nuevo usuario
 */
export const registerAPI = async (userData: RegisterRequest): Promise<RegisterResponse> => {
    return post<RegisterResponse>('/api/users/register/', userData);
};

/**
 * Obtiene el usuario actual
 */
export const getCurrentUserAPI = async (): Promise<User> => {
    return get<User>('/api/users/me/');
};

/**
 * Cierra sesión
 */
export const logoutAPI = async (refresh: string): Promise<void> => {
    return post<void>('/api/users/logout/', { refresh });
};

/**
 * Cambia la contraseña del usuario actual
 */
export const changePasswordAPI = async (data: ChangePasswordRequest): Promise<void> => {
    return post<void>('/api/users/change-password/', data);
};

/**
 * Solicita restablecimiento de contraseña
 */
export const resetPasswordAPI = async (data: ResetPasswordRequest): Promise<void> => {
    return post<void>('/api/users/reset-password/', data);
};

/**
 * Confirma restablecimiento de contraseña
 */
export const resetPasswordConfirmAPI = async (data: ResetPasswordConfirmRequest): Promise<void> => {
    return post<void>('/api/users/reset-password/confirm/', data);
};

/**
 * Actualiza perfil de usuario
 */
export const updateProfileAPI = async (data: Partial<User>): Promise<User> => {
    return patch<User>('/api/users/me/', data);
};

// Alias para mantener compatibilidad con AuthContext
export const authAPI = {
    login: loginAPI,
    register: registerAPI,
    refreshToken: refreshTokenAPI,
    getCurrentUser: getCurrentUserAPI,
    logout: logoutAPI,
    changePassword: changePasswordAPI,
    resetPassword: resetPasswordAPI,
    resetPasswordConfirm: resetPasswordConfirmAPI,
    updateProfile: updateProfileAPI,
};
