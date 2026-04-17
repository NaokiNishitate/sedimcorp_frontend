/**
 * Tipos relacionados con cursos y eventos
 */

import { User } from "./auth.types";

export interface Category {
    id: string;
    name: string;
    slug: string;
    description: string | null;
    icon: string | null;
    image: string | null;
    is_active: boolean;
    order: number;
    courses_count?: number;
}

export interface Course {
    id: string;
    code: string;
    title: string;
    slug: string;
    category: Category;
    description: string;
    short_description: string;
    objectives: string;
    requirements: string | null;
    target_audience: string | null;
    cover_image: string;
    thumbnail_image: string | null;
    promotional_video: string | null;
    difficulty: 'BASIC' | 'INTERMEDIATE' | 'ADVANCED' | 'SPECIALIZED';
    modality: 'ONLINE' | 'ONLINE_ASYNC' | 'PRESENTIAL' | 'MIXED';
    duration_hours: number;
    duration_weeks: number;
    hours_per_week: number | null;
    max_participants: number;
    min_participants: number;
    start_date: string;
    end_date: string;
    enrollment_start: string;
    enrollment_end: string;
    coordinator: User;
    instructors: User[];
    assistants: User[];
    price: number;
    discount_price: number | null;
    early_bird_price: number | null;
    early_bird_deadline: string | null;
    status: 'DRAFT' | 'PUBLISHED' | 'IN_PROGRESS' | 'COMPLETED' | 'CANCELLED';
    is_featured: boolean;
    is_certifiable: boolean;
    enrollment_count: number;
    rating_avg: number;
    rating_count: number;
    modules?: CourseModule[];
    schedules?: Schedule[];
    current_price?: number;
    available_slots?: number;
    is_enrollment_open?: boolean;
}

export interface CourseModule {
    id: string;
    title: string;
    description: string | null;
    order: number;
    duration_hours: number;
    objectives: string[];
    content: Record<string, any>;
    resources: string[];
    is_visible: boolean;
}

export interface Schedule {
    id: string;
    day_of_week: number;
    day_display: string;
    start_time: string;
    end_time: string;
    room: string | null;
    meeting_link: string | null;
    is_active: boolean;
}

export interface CourseListFilters {
    search?: string;
    category?: string;
    difficulty?: string;
    modality?: string;
    min_price?: number;
    max_price?: number;
    start_after?: string;
    start_before?: string;
    is_featured?: boolean;
    is_certifiable?: boolean;
    has_available_slots?: boolean;
    status?: string;
    page?: number;
    page_size?: number;
    ordering?: string;
}

export interface Enrollment {
    id: string;
    enrollment_code: string;
    course: Course;
    course_title: string;
    participant: User;
    participant_name: string;
    enrollment_date: string;
    status: EnrollmentStatus;
    payment_method: string | null;
    payment_amount: number;
    payment_date: string | null;
    payment_reference: string | null;
    payment_confirmed: boolean;
    attendance_percentage: number;
    final_grade: number | null;
    is_approved: boolean;
    completion_date: string | null;
    rating: number | null;
    feedback: string | null;
}

export type EnrollmentStatus =
    | 'PENDING'
    | 'CONFIRMED'
    | 'IN_PROGRESS'
    | 'COMPLETED'
    | 'CERTIFIED'
    | 'CANCELLED'
    | 'REFUNDED';

export interface Attendance {
    id: string;
    enrollment: string;
    participant_name: string;
    session_date: string;
    session_topic: string;
    check_in_time: string;
    check_out_time: string | null;
    duration_minutes: number;
    is_present: boolean;
    is_late: boolean;
    late_minutes: number;
    notes: string | null;
}

export interface CourseRating {
    rating: number;
    feedback: string;
}
