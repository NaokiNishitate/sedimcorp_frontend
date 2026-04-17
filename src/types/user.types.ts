/**
 * Tipos relacionados con usuarios y perfiles
 */

export interface UserProfile {
    id: string;
    email: string;
    first_name: string;
    last_name: string;
    full_name: string;
    user_type: UserRole;
    document_type: string;
    document_number: string;
    phone: string | null;
    gender: 'M' | 'F' | 'O' | 'N' | null;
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

export type UserRole = 'ADMIN' | 'STAFF' | 'INSTRUCTOR' | 'PARTICIPANT';

export interface UserListFilters {
    search?: string;
    user_type?: UserRole;
    is_active?: boolean;
    email_verified?: boolean;
    page?: number;
    page_size?: number;
    ordering?: string;
}

export interface UserActivityFilters {
    activity_type?: string;
    start_date?: string;
    end_date?: string;
    page?: number;
    page_size?: number;
}

export interface ProfileUpdateData {
    first_name?: string;
    last_name?: string;
    phone?: string;
    gender?: string;
    birth_date?: string;
    address?: string;
    professional_title?: string;
    specialization?: string;
    biography?: string;
    receive_notifications?: boolean;
    receive_promotions?: boolean;
    language_preference?: string;
}

export interface UserStats {
    total_users: number;
    active_users: number;
    new_users_last_month: number;
    users_by_type: Record<UserRole, number>;
    users_by_month: Array<{ month: string; count: number }>;
}
