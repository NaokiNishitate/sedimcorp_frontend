'use client';

import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { useRouter } from 'next/navigation';
import toast from 'react-hot-toast';
import { authAPI } from '@/services/api/auth.api';
import { storageService } from '@/services/storage.service';
import { User, RegisterRequest } from '@/types';

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    isAuthenticated: boolean;
    login: (email: string, password: string) => Promise<void>;
    logout: () => Promise<void>;
    register: (userData: any) => Promise<void>;
    changePassword: (oldPassword: string, newPassword: string) => Promise<void>;
    resetPassword: (email: string) => Promise<void>;
    resetPasswordConfirm: (token: string, newPassword: string) => Promise<void>;
    updateProfile: (data: Partial<User>) => Promise<void>;
    refreshUser: () => Promise<void>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    /**
     * Carga los datos del usuario actual
     */
    const loadUser = useCallback(async () => {
        const token = storageService.getAccessToken();

        if (!token) {
            setUser(null);
            setIsLoading(false);
            return;
        }

        try {
            const response = await authAPI.getCurrentUser();
            setUser(response);
            storageService.setUserData(response); // Guardamos los datos para persistencia
        } catch (error) {
            console.error('Error loading user:', error);
            storageService.clearTokens();
            setUser(null);
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        loadUser();
    }, [loadUser]);

    /**
     * Inicia sesión con email y contraseña
     */
    const login = async (email: string, password: string) => {
        setIsLoading(true);
        try {
            const response = await authAPI.login(email, password);
            const { access, refresh } = response.tokens;

            storageService.setTokens(access, refresh);
            setUser(response.user);
            storageService.setUserData(response.user); // Guardamos los datos del usuario logueado

            toast.success('Bienvenido a SEDIMCORP');

            // Redirigir según rol
            if (response.user.user_type === 'ADMIN' || response.user.user_type === 'STAFF') {
                router.push('/admin');
            } else {
                router.push('/dashboard');
            }
        } catch (error: any) {
            const message = error.response?.data?.error ||
                error.response?.data?.detail ||
                error.response?.data?.message ||
                'Error al iniciar sesión';
            toast.error(message);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Cierra sesión
     */
    const logout = async () => {
        setIsLoading(true);
        try {
            const refreshToken = storageService.getRefreshToken();

            // Limpieza local PRIMERO para asegurar que el usuario salga incluso si el server falla
            const cleanup = () => {
                storageService.clearTokens();
                setUser(null);
                router.push('/login');
                setIsLoading(false);
                toast.success('Sesión cerrada correctamente');
            };

            if (refreshToken) {
                // Intentamos invalidar en el backend
                try {
                    await authAPI.logout(refreshToken);
                } catch (err) {
                    console.warn('Backend logout failed, continuing with local cleanup', err);
                }
            }

            cleanup();
        } catch (error) {
            console.error('Logout error:', error);
            // Asegurar limpieza en caso de error inesperado
            storageService.clearTokens();
            setUser(null);
            router.push('/login');
            setIsLoading(false);
        }
    };

    /**
     * Registra un nuevo usuario
     */
    const register = async (userData: any) => {
        setIsLoading(true);
        try {
            // Limpieza de datos antes de enviar
            const dataToSubmit = {
                ...userData,
                email: userData.email.toLowerCase().trim(),
                user_type: 'PARTICIPANT' // Forzamos PARTICIPANT para registros normales
            };

            // Si el teléfono está vacío, lo eliminamos para que el backend lo trate como null
            if (!dataToSubmit.phone || dataToSubmit.phone.trim() === '') {
                delete dataToSubmit.phone;
            }

            const response = await authAPI.register(dataToSubmit as RegisterRequest);

            // Extraer tokens de la respuesta (el backend los devuelve en response.tokens)
            const { access, refresh } = response.tokens || {};

            if (access && refresh) {
                storageService.setTokens(access, refresh);

                // Cargamos los datos completos del usuario
                const userResponse = await authAPI.getCurrentUser();
                setUser(userResponse);
                storageService.setUserData(userResponse);

                toast.success('Cuenta creada exitosamente');

                // Redirigir según rol (aunque por ahora sea PARTICIPANT, dejamos la lógica)
                if (userResponse.user_type === 'ADMIN' || userResponse.user_type === 'STAFF') {
                    router.push('/admin');
                } else {
                    router.push('/dashboard');
                }
            } else {
                toast.success('Registro exitoso. Por favor inicia sesión.');
                router.push('/login');
            }
        } catch (error: any) {
            const errors = error.response?.data;
            let message = 'Error al registrar usuario';

            if (errors) {
                // Si el backend envía un objeto con campos específicos, tomamos el primero que falle
                const firstKey = Object.keys(errors)[0];
                if (Array.isArray(errors[firstKey])) {
                    message = errors[firstKey][0];
                } else if (typeof errors[firstKey] === 'string') {
                    message = errors[firstKey];
                } else if (errors.detail) {
                    message = errors.detail;
                } else if (errors.error) {
                    message = errors.error;
                }
            }

            toast.error(message);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Cambia la contraseña del usuario actual
     */
    const changePassword = async (oldPassword: string, newPassword: string) => {
        setIsLoading(true);
        try {
            await authAPI.changePassword({
                old_password: oldPassword,
                new_password: newPassword,
                new_password_confirm: newPassword
            });
            toast.success('Contraseña actualizada correctamente');
        } catch (error: any) {
            const message = error.response?.data?.error || 'Error al cambiar contraseña';
            toast.error(message);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Solicita restablecimiento de contraseña
     */
    const resetPassword = async (email: string) => {
        setIsLoading(true);
        try {
            await authAPI.resetPassword({ email });
            toast.success('Si el email está registrado, recibirás instrucciones');
        } catch (error: any) {
            // No mostramos error específico por seguridad
            toast.success('Si el email está registrado, recibirás instrucciones');
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Confirma restablecimiento de contraseña con token
     */
    const resetPasswordConfirm = async (token: string, newPassword: string) => {
        setIsLoading(true);
        try {
            await authAPI.resetPasswordConfirm({
                token,
                new_password: newPassword,
                new_password_confirm: newPassword
            });
            toast.success('Contraseña restablecida correctamente');
            router.push('/login');
        } catch (error: any) {
            const message = error.response?.data?.error || 'Error al restablecer contraseña';
            toast.error(message);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Actualiza el perfil del usuario
     */
    const updateProfile = async (data: Partial<User>) => {
        setIsLoading(true);
        try {
            const response = await authAPI.updateProfile(data);
            setUser(response);
            toast.success('Perfil actualizado correctamente');
        } catch (error: any) {
            const message = error.response?.data?.error || 'Error al actualizar perfil';
            toast.error(message);
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    /**
     * Refresca los datos del usuario actual
     */
    const refreshUser = async () => {
        await loadUser();
    };

    const value = {
        user,
        isLoading,
        isAuthenticated: !!user,
        login,
        logout,
        register,
        changePassword,
        resetPassword,
        resetPasswordConfirm,
        updateProfile,
        refreshUser,
    };

    return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
