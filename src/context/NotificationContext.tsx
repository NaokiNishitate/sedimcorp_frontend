'use client';

import React, { createContext, useContext, useState, useCallback } from 'react';

interface Notification {
    id: string;
    title: string;
    message: string;
    type: 'info' | 'success' | 'warning' | 'error';
    read: boolean;
    createdAt: Date;
    link?: string;
}

interface NotificationContextType {
    notifications: Notification[];
    unreadCount: number;
    addNotification: (notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => void;
    markAsRead: (id: string) => void;
    markAllAsRead: () => void;
    removeNotification: (id: string) => void;
    clearAll: () => void;
}

const NotificationContext = createContext<NotificationContextType | undefined>(undefined);

export function NotificationProvider({ children }: { children: React.ReactNode }) {
    const [notifications, setNotifications] = useState<Notification[]>([
        {
            id: '1',
            title: '¡Bienvenido a SEDIMCORP!',
            message: 'Gracias por registrarte. Explora nuestros cursos disponibles.',
            type: 'info',
            read: false,
            createdAt: new Date(Date.now() - 1000 * 60 * 60), // 1 hora atrás
        },
        {
            id: '2',
            title: 'Curso completado',
            message: 'Has finalizado con éxito el curso de "Ingeniería Sismorresistente".',
            type: 'success',
            read: false,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 día atrás
        },
        {
            id: '3',
            title: 'Certificado disponible',
            message: 'Tu certificado para el curso de "Excel Avanzado" ya está disponible.',
            type: 'success',
            read: true,
            createdAt: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 días atrás
        }
    ]);

    const unreadCount = notifications.filter(n => !n.read).length;

    /**
     * Agrega una nueva notificación
     */
    const addNotification = useCallback((notification: Omit<Notification, 'id' | 'read' | 'createdAt'>) => {
        const newNotification: Notification = {
            ...notification,
            id: Date.now().toString(),
            read: false,
            createdAt: new Date(),
        };

        setNotifications(prev => [newNotification, ...prev]);

        // Auto limpiar después de 30 segundos (solo para notificaciones no críticas)
        if (notification.type !== 'error') {
            setTimeout(() => {
                setNotifications(prev => prev.filter(n => n.id !== newNotification.id));
            }, 30000);
        }
    }, []);

    /**
     * Marca una notificación como leída
     */
    const markAsRead = useCallback((id: string) => {
        setNotifications(prev =>
            prev.map(notif =>
                notif.id === id ? { ...notif, read: true } : notif
            )
        );
    }, []);

    /**
     * Marca todas las notificaciones como leídas
     */
    const markAllAsRead = useCallback(() => {
        setNotifications(prev =>
            prev.map(notif => ({ ...notif, read: true }))
        );
    }, []);

    /**
     * Elimina una notificación
     */
    const removeNotification = useCallback((id: string) => {
        setNotifications(prev => prev.filter(n => n.id !== id));
    }, []);

    /**
     * Limpia todas las notificaciones
     */
    const clearAll = useCallback(() => {
        setNotifications([]);
    }, []);

    const value = {
        notifications,
        unreadCount,
        addNotification,
        markAsRead,
        markAllAsRead,
        removeNotification,
        clearAll,
    };

    return (
        <NotificationContext.Provider value={value}>
            {children}
        </NotificationContext.Provider>
    );
}

export function useNotifications() {
    const context = useContext(NotificationContext);
    if (context === undefined) {
        throw new Error('useNotifications must be used within a NotificationProvider');
    }
    return context;
}
