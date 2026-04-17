/**
 * Servicio de autenticación
 * Maneja la lógica de autenticación, tokens y sesión de usuario
 */

import { jwtDecode } from 'jwt-decode';
import { storageService } from './storage.service';
import { authAPI } from '@/services/api/auth.api';
import { User, Tokens } from '@/types';

interface DecodedToken {
    user_id: string;
    user_type: string;
    exp: number;
    iat: number;
}

class AuthService {
    private refreshTimeout: NodeJS.Timeout | null = null;

    /**
     * Inicia sesión con email y contraseña
     */
    async login(email: string, password: string): Promise<{ user: User; tokens: Tokens }> {
        const response = await authAPI.login(email, password);
        const { user, tokens } = response;

        this.setTokens(tokens);
        this.scheduleTokenRefresh(tokens.access);

        return { user, tokens };
    }

    /**
     * Registra un nuevo usuario
     */
    async register(userData: any): Promise<{ user: User; tokens: Tokens }> {
        const response = await authAPI.register(userData);
        const { user, tokens } = response;

        this.setTokens(tokens);
        this.scheduleTokenRefresh(tokens.access);

        return { user, tokens };
    }

    /**
     * Cierra sesión
     */
    async logout(): Promise<void> {
        const refreshToken = storageService.getRefreshToken();
        if (refreshToken) {
            try {
                await authAPI.logout(refreshToken);
            } catch (error) {
                console.error('Error en logout:', error);
            }
        }

        this.clearTokens();
        this.clearRefreshTimeout();
    }

    /**
     * Refresca el token de acceso
     */
    async refreshAccessToken(): Promise<string | null> {
        const refreshToken = storageService.getRefreshToken();
        if (!refreshToken) {
            return null;
        }

        try {
            const response = await authAPI.refreshToken(refreshToken);
            const { access } = response;

            storageService.setAccessToken(access);
            this.scheduleTokenRefresh(access);

            return access;
        } catch (error) {
            console.error('Error refreshing token:', error);
            this.clearTokens();
            return null;
        }
    }

    /**
     * Obtiene el usuario actual
     */
    async getCurrentUser(): Promise<User | null> {
        const token = storageService.getAccessToken();
        if (!token || this.isTokenExpired(token)) {
            return null;
        }

        try {
            const user = await authAPI.getCurrentUser();
            storageService.setUserData(user);
            return user;
        } catch (error) {
            console.error('Error getting current user:', error);
            return null;
        }
    }

    /**
     * Cambia la contraseña
     */
    async changePassword(oldPassword: string, newPassword: string): Promise<void> {
        await authAPI.changePassword({
            old_password: oldPassword,
            new_password: newPassword,
            new_password_confirm: newPassword,
        });
    }

    /**
     * Solicita restablecimiento de contraseña
     */
    async resetPassword(email: string): Promise<void> {
        await authAPI.resetPassword({ email });
    }

    /**
     * Confirma restablecimiento de contraseña
     */
    async resetPasswordConfirm(token: string, newPassword: string): Promise<void> {
        await authAPI.resetPasswordConfirm({
            token,
            new_password: newPassword,
            new_password_confirm: newPassword,
        });
    }

    /**
     * Actualiza el perfil del usuario
     */
    async updateProfile(data: Partial<User>): Promise<User> {
        const user = await authAPI.updateProfile(data);
        storageService.setUserData(user);
        return user;
    }

    /**
     * Verifica si el usuario está autenticado
     */
    isAuthenticated(): boolean {
        const token = storageService.getAccessToken();
        return !!token && !this.isTokenExpired(token);
    }

    /**
     * Verifica si el token ha expirado
     */
    isTokenExpired(token: string): boolean {
        try {
            const decoded = jwtDecode<DecodedToken>(token);
            return decoded.exp * 1000 < Date.now();
        } catch {
            return true;
        }
    }

    /**
     * Obtiene el tipo de usuario del token
     */
    getUserType(): string | null {
        const token = storageService.getAccessToken();
        if (!token) return null;

        try {
            const decoded = jwtDecode<DecodedToken>(token);
            return decoded.user_type;
        } catch {
            return null;
        }
    }

    /**
     * Obtiene el ID del usuario del token
     */
    getUserId(): string | null {
        const token = storageService.getAccessToken();
        if (!token) return null;

        try {
            const decoded = jwtDecode<DecodedToken>(token);
            return decoded.user_id;
        } catch {
            return null;
        }
    }

    /**
     * Establece los tokens
     */
    private setTokens(tokens: Tokens): void {
        storageService.setTokens(tokens.access, tokens.refresh);
    }

    /**
     * Elimina los tokens
     */
    private clearTokens(): void {
        storageService.clearTokens();
    }

    /**
     * Programa la renovación automática del token
     */
    private scheduleTokenRefresh(token: string): void {
        this.clearRefreshTimeout();

        try {
            const decoded = jwtDecode<DecodedToken>(token);
            const expiresIn = decoded.exp * 1000 - Date.now();
            const refreshTime = expiresIn - 5 * 60 * 1000; // 5 minutos antes de expirar

            if (refreshTime > 0) {
                this.refreshTimeout = setTimeout(() => {
                    this.refreshAccessToken();
                }, refreshTime);
            }
        } catch (error) {
            console.error('Error scheduling token refresh:', error);
        }
    }

    /**
     * Limpia el timeout de renovación
     */
    private clearRefreshTimeout(): void {
        if (this.refreshTimeout) {
            clearTimeout(this.refreshTimeout);
            this.refreshTimeout = null;
        }
    }
}

export const authService = new AuthService();
export default authService;
