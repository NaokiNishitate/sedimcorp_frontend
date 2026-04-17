/**
 * Tipos para respuestas de API y paginación
 */

export interface ApiResponse<T = any> {
    data: T;
    message?: string;
    status: number;
    success: boolean;
}

export interface PaginatedResponse<T> {
    count: number;
    next: string | null;
    previous: string | null;
    results: T[];
    total_pages?: number;
    current_page?: number;
}

export interface ApiError {
    message: string;
    status: number;
    errors?: Record<string, string[]>;
}

export interface RequestConfig {
    headers?: Record<string, string>;
    params?: Record<string, any>;
    signal?: AbortSignal;
}

export interface PaginationParams {
    page?: number;
    page_size?: number;
    search?: string;
    ordering?: string;
}

export interface DateRangeFilter {
    start_date?: string;
    end_date?: string;
}

export interface SelectOption {
    value: string | number;
    label: string;
    disabled?: boolean;
}

export interface BreadcrumbItem {
    title: string;
    href?: string;
    icon?: React.ComponentType<{ className?: string }>;
}

export interface TabItem {
    key: string;
    label: string;
    icon?: React.ComponentType<{ className?: string }>;
    disabled?: boolean;
}

export interface Column<T = any> {
    key: keyof T | string;
    title: string;
    sortable?: boolean;
    filterable?: boolean;
    render?: (value: any, record: T) => React.ReactNode;
    width?: number | string;
    align?: 'left' | 'center' | 'right';
}
