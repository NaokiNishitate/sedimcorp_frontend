/**
 * Tipos relacionados con autenticación
 */

export interface LoginRequest {
    email: string;
    password: string;
}

export interface LoginResponse {
    user: User;
    tokens: Tokens;
}

export interface RegisterRequest {
    email: string;
    password: string;
    password_confirm: string;
    first_name: string;
    last_name: string;
    document_type?: string;
    document_number: string;
    phone?: string;
    user_type?: string;
}

export interface RegisterResponse {
    user: User;
    tokens: Tokens;
}

export interface Tokens {
    access: string;
    refresh: string;
}

export interface ChangePasswordRequest {
    old_password: string;
    new_password: string;
    new_password_confirm: string;
}

export interface ResetPasswordRequest {
    email: string;
}

export interface ResetPasswordConfirmRequest {
    token: string;
    new_password: string;
    new_password_confirm: string;
}

export interface User {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    full_name: string;
    user_type: 'ADMIN' | 'STAFF' | 'INSTRUCTOR' | 'PARTICIPANT';
    document_type: string;
    document_number: string;
    phone: string | null;
    gender: string | null;
    birth_date: string | null;
    address: string | null;
    profile_image: string | null;
    professional_title: string | null;
    specialization: string | null;
    biography: string | null;
    is_active: boolean;
    email_verified: boolean;
    phone_verified: boolean;
    date_joined: string;
    last_login: string | null;
    receive_notifications: boolean;
    receive_promotions: boolean;
    language_preference: string;
}

export interface UserActivity {
    id: string;
    activity_type: string;
    activity_type_display: string;
    description: string;
    ip_address: string;
    timestamp: string;
    metadata: Record<string, any>;
}

export interface PasswordReset {
    id: string;
    user: string;
    created_at: string;
    expires_at: string;
    is_used: boolean;
}
