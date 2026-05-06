'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Alert } from '@/components/ui/Alert';
import { Bell, Moon, Globe, Shield, Lock, AlertCircle, CheckCircle } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';

export default function SettingsPage() {
    const { user, changePassword, updateProfile } = useAuth();
    const { theme, toggleTheme } = useTheme();
    const [receiveNotifications, setReceiveNotifications] = useState<boolean>(user?.receive_notifications ?? true);
    const [receivePromotions, setReceivePromotions] = useState<boolean>(user?.receive_promotions ?? false);
    const [language, setLanguage] = useState(user?.language_preference || 'es');
    const [isUpdatingPreferences, setIsUpdatingPreferences] = useState(false);
    const [passwordData, setPasswordData] = useState({
        old_password: '',
        new_password: '',
        new_password_confirm: '',
    });
    const [passwordError, setPasswordError] = useState<string | null>(null);
    const [passwordSuccess, setPasswordSuccess] = useState<string | null>(null);
    const [isChangingPassword, setIsChangingPassword] = useState(false);

    const handleUpdatePreferences = async () => {
        setIsUpdatingPreferences(true);
        try {
            await updateProfile({
                receive_notifications: receiveNotifications,
                receive_promotions: receivePromotions,
                language_preference: language
            });
        } catch (err) {
            console.error('Error updating preferences:', err);
        } finally {
            setIsUpdatingPreferences(false);
        }
    };

    const handlePasswordChange = async (e: React.FormEvent) => {
        e.preventDefault();
        setPasswordError(null);
        setPasswordSuccess(null);

        if (passwordData.new_password !== passwordData.new_password_confirm) {
            setPasswordError('Las contraseñas nuevas no coinciden');
            return;
        }

        if (passwordData.new_password.length < 8) {
            setPasswordError('La contraseña debe tener al menos 8 caracteres');
            return;
        }

        setIsChangingPassword(true);
        try {
            await changePassword(passwordData.old_password, passwordData.new_password);
            setPasswordSuccess('Contraseña actualizada correctamente');
            setPasswordData({ old_password: '', new_password: '', new_password_confirm: '' });
        } catch (err: any) {
            setPasswordError(err.response?.data?.error || 'Error al cambiar la contraseña');
        } finally {
            setIsChangingPassword(false);
        }
    };

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Configuración</h1>

            {/* Preferencias */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Bell className="w-5 h-5" />
                        Notificaciones
                    </CardTitle>
                    <CardDescription>
                        Configura cómo quieres recibir notificaciones
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4">
                    <label className="flex items-center justify-between cursor-pointer">
                        <div>
                            <p className="font-medium text-gray-900">Notificaciones del sistema</p>
                            <p className="text-sm text-gray-500">Recibe alertas sobre tus cursos y certificados</p>
                        </div>
                        <button
                            onClick={() => setReceiveNotifications(prev => !prev)}
                            className={`relative w-11 h-6 rounded-full transition-colors ${receiveNotifications ? 'bg-primary-500' : 'bg-gray-300'
                                }`}
                        >
                            <span
                                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${receiveNotifications ? 'right-0.5' : 'left-0.5'
                                    }`}
                            />
                        </button>
                    </label>
                    <label className="flex items-center justify-between cursor-pointer">
                        <div>
                            <p className="font-medium text-gray-900">Promociones y ofertas</p>
                            <p className="text-sm text-gray-500">Recibe información sobre nuevos cursos y descuentos</p>
                        </div>
                        <button
                            onClick={() => setReceivePromotions(prev => !prev)}
                            className={`relative w-11 h-6 rounded-full transition-colors ${receivePromotions ? 'bg-primary-500' : 'bg-gray-300'
                                }`}
                        >
                            <span
                                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${receivePromotions ? 'right-0.5' : 'left-0.5'
                                    }`}
                            />
                        </button>
                    </label>
                </CardContent>
            </Card>

            {/* Apariencia */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Moon className="w-5 h-5" />
                        Apariencia
                    </CardTitle>
                    <CardDescription>
                        Personaliza la apariencia de la plataforma
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <label className="flex items-center justify-between cursor-pointer">
                        <div>
                            <p className="font-medium text-gray-900">Modo oscuro</p>
                            <p className="text-sm text-gray-500">Cambia entre tema claro y oscuro</p>
                        </div>
                        <button
                            onClick={toggleTheme}
                            className={`relative w-11 h-6 rounded-full transition-colors ${theme === 'dark' ? 'bg-primary-500' : 'bg-gray-300'
                                }`}
                        >
                            <span
                                className={`absolute top-0.5 w-5 h-5 bg-white rounded-full transition-transform ${theme === 'dark' ? 'right-0.5' : 'left-0.5'
                                    }`}
                            />
                        </button>
                    </label>
                </CardContent>
            </Card>

            {/* Idioma */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Globe className="w-5 h-5" />
                        Idioma
                    </CardTitle>
                    <CardDescription>
                        Selecciona tu idioma preferido
                    </CardDescription>
                </CardHeader>
                <CardContent className="space-y-6">
                    <select
                        value={language}
                        onChange={(e) => setLanguage(e.target.value)}
                        className="w-full md:w-64 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                    >
                        <option value="es">Español</option>
                        <option value="en">English</option>
                    </select>

                    <div className="pt-4 border-t border-gray-100">
                        <Button 
                            onClick={handleUpdatePreferences} 
                            variant="primary" 
                            isLoading={isUpdatingPreferences}
                        >
                            Guardar Cambios de Preferencias
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Seguridad - Cambiar contraseña */}
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2">
                        <Lock className="w-5 h-5" />
                        Seguridad
                    </CardTitle>
                    <CardDescription>
                        Cambia tu contraseña para mantener tu cuenta segura
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handlePasswordChange} className="space-y-4 max-w-md">
                        {passwordError && (
                            <Alert variant="error">
                                <AlertCircle className="w-4 h-4" />
                                <span>{passwordError}</span>
                            </Alert>
                        )}
                        {passwordSuccess && (
                            <Alert variant="success">
                                <CheckCircle className="w-4 h-4" />
                                <span>{passwordSuccess}</span>
                            </Alert>
                        )}
                        <Input
                            label="Contraseña actual"
                            type="password"
                            placeholder="••••••••"
                            value={passwordData.old_password}
                            onChange={(e) => setPasswordData({ ...passwordData, old_password: e.target.value })}
                            required
                        />
                        <Input
                            label="Nueva contraseña"
                            type="password"
                            placeholder="••••••••"
                            value={passwordData.new_password}
                            onChange={(e) => setPasswordData({ ...passwordData, new_password: e.target.value })}
                            required
                        />
                        <Input
                            label="Confirmar nueva contraseña"
                            type="password"
                            placeholder="••••••••"
                            value={passwordData.new_password_confirm}
                            onChange={(e) => setPasswordData({ ...passwordData, new_password_confirm: e.target.value })}
                            required
                        />
                        <Button type="submit" variant="primary" isLoading={isChangingPassword}>
                            Cambiar Contraseña
                        </Button>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
