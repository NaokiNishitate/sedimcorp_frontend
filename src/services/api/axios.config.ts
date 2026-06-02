/**
 * Configuración de Axios para la aplicación
 */

import axios, { AxiosInstance, AxiosRequestConfig, AxiosResponse, AxiosError, InternalAxiosRequestConfig } from 'axios';
import { storageService } from '@/services/storage.service';

// Configuración base
const axiosConfig: AxiosRequestConfig = {
    // Usamos la URL de la API desde las variables de entorno
    // Si no está definida, usamos el localhost por defecto
    baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000',
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
};

// Crear instancia de axios
export const axiosInstance: AxiosInstance = axios.create(axiosConfig);

// Variable para evitar múltiples solicitudes de refresh
let isRefreshing = false;
let failedQueue: Array<{
    resolve: (value?: unknown) => void;
    reject: (reason?: unknown) => void;
}> = [];

/**
 * Procesa la cola de solicitudes fallidas
 */
const processQueue = (error: Error | null, token: string | null = null) => {
    failedQueue.forEach(promise => {
        if (error) {
            promise.reject(error);
        } else {
            promise.resolve(token);
        }
    });
    failedQueue = [];
};

/**
 * Interceptor de solicitudes - Agrega token de autenticación
 */
axiosInstance.interceptors.request.use(
    (config: InternalAxiosRequestConfig) => {
        const token = storageService.getAccessToken();
        
        // No agregar Authorization para peticiones de token refresh o si no hay token
        // También evitamos enviar tokens que sean strings "null" o "undefined"
        const isAuthRequest = config.url?.includes('/auth/token/') || 
                             config.url?.includes('/users/login/') || 
                             config.url?.includes('/users/register/');
        
        if (token && token !== 'null' && token !== 'undefined' && !isAuthRequest && config.headers) {
            // Usar .set() para asegurar compatibilidad con AxiosHeaders en v1.x
            config.headers.set('Authorization', `Bearer ${token}`);
        }
        
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

/**
 * Interceptor de respuestas - Maneja errores de autenticación
 */
axiosInstance.interceptors.response.use(
    (response: AxiosResponse) => {
        return response;
    },
    async (error: AxiosError) => {
        const originalRequest = error.config as InternalAxiosRequestConfig & { _retry?: boolean };

        // Si el error es 401 y no es una solicitud de refresh
        if (error.response?.status === 401 && !originalRequest._retry) {
            // Evitar loop infinito en la petición de refresh
            if (originalRequest.url?.includes('/token/refresh/')) {
                storageService.clearTokens();
                if (typeof window !== 'undefined') {
                    window.location.href = '/login';
                }
                return Promise.reject(error);
            }

            // Si ya se está refrescando, agregar a la cola
            if (isRefreshing) {
                return new Promise((resolve, reject) => {
                    failedQueue.push({ resolve, reject });
                })
                    .then(token => {
                        if (originalRequest.headers) {
                            originalRequest.headers.set('Authorization', `Bearer ${token}`);
                        }
                        return axiosInstance(originalRequest);
                    })
                    .catch(err => Promise.reject(err));
            }

            originalRequest._retry = true;
            isRefreshing = true;

            try {
                const refreshToken = storageService.getRefreshToken();
                if (!refreshToken) {
                    throw new Error('No refresh token available');
                }

                const response = await axiosInstance.post('/api/auth/token/refresh/', {
                    refresh: refreshToken,
                });

                const { access } = response.data;
                storageService.setAccessToken(access);
                processQueue(null, access);

                if (originalRequest.headers) {
                    originalRequest.headers.set('Authorization', `Bearer ${access}`);
                }

                return axiosInstance(originalRequest);
            } catch (refreshError) {
                processQueue(refreshError as Error, null);
                storageService.clearTokens();
                if (typeof window !== 'undefined') {
                    window.location.href = '/login';
                }
                return Promise.reject(refreshError);
            } finally {
                isRefreshing = false;
            }
        }

        return Promise.reject(error);
    }
);

/**
 * Helper para peticiones GET
 */
export const get = async <T = any>(url: string, params?: any): Promise<T> => {
    const response = await axiosInstance.get<T>(url, { params });
    return response.data;
};

/**
 * Helper para peticiones POST
 */
export const post = async <T = any>(url: string, data?: any): Promise<T> => {
    try {
        const response = await axiosInstance.post<T>(url, data);
        return response.data;
    } catch (error: any) {
        console.error(`[POST ERROR] ${url}`, error.response?.data || error.message);
        throw error;
    }
};

/**
 * Helper para peticiones PUT
 */
export const put = async <T = any>(url: string, data?: any): Promise<T> => {
    try {
        const response = await axiosInstance.put<T>(url, data);
        return response.data;
    } catch (error: any) {
        console.error(`[PUT ERROR] ${url}`, error.response?.data || error.message);
        throw error;
    }
};

/**
 * Helper para peticiones PATCH
 */
export const patch = async <T = any>(url: string, data?: any): Promise<T> => {
    try {
        const response = await axiosInstance.patch<T>(url, data);
        return response.data;
    } catch (error: any) {
        console.error(`[PATCH ERROR] ${url}`, error.response?.data || error.message);
        throw error;
    }
};

/**
 * Helper para subir archivos (multipart/form-data)
 */
export const upload = async <T = any>(url: string, data: FormData): Promise<T> => {
    try {
        const response = await axiosInstance.post<T>(url, data, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
        return response.data;
    } catch (error: any) {
        console.error(`[UPLOAD ERROR] ${url}`, error.response?.data || error.message);
        throw error;
    }
};

/**
 * Helper para peticiones DELETE
 */
export const del = async <T = any>(url: string): Promise<T> => {
    try {
        const response = await axiosInstance.delete<T>(url);
        return response.data;
    } catch (error: any) {
        console.error(`[DELETE ERROR] ${url}`, error.response?.data || error.message);
        throw error;
    }
};

export default axiosInstance;
