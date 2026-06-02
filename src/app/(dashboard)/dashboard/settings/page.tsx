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
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Preferencias y Seguridad</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Configuración</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Personaliza tu experiencia, gestiona notificaciones y mantén tu cuenta segura.</p>
                </div>
            </div>

            <div className="grid lg:grid-cols-2 gap-8">
                <div className="space-y-8">
                    {/* Preferencias */}
                    <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 overflow-hidden">
                        <CardHeader className="p-8 pb-4">
                            <CardTitle className="flex items-center gap-3 text-xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">
                                <div className="p-2 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-xl">
                                    <Bell className="w-5 h-5" />
                                </div>
                                Notificaciones
                            </CardTitle>
                            <CardDescription className="text-gray-500 dark:text-gray-400 font-medium">
                                Configura cómo quieres recibir alertas y promociones
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 pt-4 space-y-6">
                            <label className="flex items-center justify-between cursor-pointer group p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-navy-800 transition-all border border-transparent hover:border-gray-100 dark:hover:border-navy-700">
                                <div>
                                    <p className="font-bold text-navy-700 dark:text-white group-hover:text-primary-500 transition-colors">Notificaciones del sistema</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Recibe alertas sobre tus cursos y certificados</p>
                                </div>
                                <button
                                    onClick={() => setReceiveNotifications(prev => !prev)}
                                    className={`relative w-12 h-6 rounded-full transition-all duration-300 ${receiveNotifications ? 'bg-primary-500' : 'bg-gray-300 dark:bg-navy-700'
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${receiveNotifications ? 'left-7' : 'left-1'
                                            } shadow-md`}
                                    />
                                </button>
                            </label>
                            <label className="flex items-center justify-between cursor-pointer group p-4 rounded-2xl hover:bg-gray-50 dark:hover:bg-navy-800 transition-all border border-transparent hover:border-gray-100 dark:hover:border-navy-700">
                                <div>
                                    <p className="font-bold text-navy-700 dark:text-white group-hover:text-primary-500 transition-colors">Promociones y ofertas</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Recibe información sobre nuevos cursos y descuentos</p>
                                </div>
                                <button
                                    onClick={() => setReceivePromotions(prev => !prev)}
                                    className={`relative w-12 h-6 rounded-full transition-all duration-300 ${receivePromotions ? 'bg-primary-500' : 'bg-gray-300 dark:bg-navy-700'
                                        }`}
                                >
                                    <span
                                        className={`absolute top-1 w-4 h-4 bg-white rounded-full transition-all duration-300 ${receivePromotions ? 'left-7' : 'left-1'
                                            } shadow-md`}
                                    />
                                </button>
                            </label>
                        </CardContent>
                    </Card>

                    {/* Apariencia */}
                    <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 overflow-hidden">
                        <CardHeader className="p-8 pb-4">
                            <CardTitle className="flex items-center gap-3 text-xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">
                                <div className="p-2 bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 rounded-xl">
                                    <Moon className="w-5 h-5" />
                                </div>
                                Apariencia
                            </CardTitle>
                            <CardDescription className="text-gray-500 dark:text-gray-400 font-medium">
                                Personaliza la apariencia visual de tu portal
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 pt-4">
                            <div className="flex items-center justify-between p-4 bg-gray-50 dark:bg-navy-800/50 rounded-2xl border border-gray-100 dark:border-navy-700">
                                <div>
                                    <p className="font-bold text-navy-700 dark:text-white">Modo Oscuro</p>
                                    <p className="text-xs text-gray-500 dark:text-gray-400">Alterna entre tema claro y oscuro</p>
                                </div>
                                <div className="scale-110">
                                    {/* Usamos el ThemeToggle pero lo envolvemos si es necesario o usamos el botón nativo de aquí con mejor estilo */}
                                    <button
                                        onClick={toggleTheme}
                                        className={`relative w-14 h-7 rounded-full transition-all duration-500 ${theme === 'dark' ? 'bg-navy-700 border-primary-500/30' : 'bg-blue-50 border-blue-200'
                                            } border shadow-inner`}
                                    >
                                        <div className={`absolute top-1 w-5 h-5 rounded-full transition-all duration-500 flex items-center justify-center ${
                                            theme === 'dark' ? 'left-8 bg-primary-500 text-white rotate-0' : 'left-1 bg-white text-yellow-500 rotate-180'
                                        } shadow-lg`}>
                                            {theme === 'dark' ? <Moon className="w-3 h-3" /> : <Globe className="w-3 h-3" />}
                                        </div>
                                    </button>
                                </div>
                            </div>
                        </CardContent>
                    </Card>

                    {/* Idioma */}
                    <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 overflow-hidden">
                        <CardHeader className="p-8 pb-4">
                            <CardTitle className="flex items-center gap-3 text-xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">
                                <div className="p-2 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-xl">
                                    <Globe className="w-5 h-5" />
                                </div>
                                Idioma
                            </CardTitle>
                            <CardDescription className="text-gray-500 dark:text-gray-400 font-medium">
                                Selecciona tu idioma de preferencia
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 pt-4 space-y-6">
                            <select
                                value={language}
                                onChange={(e) => setLanguage(e.target.value)}
                                className="w-full px-6 py-4 bg-gray-50 dark:bg-navy-800 border-none rounded-2xl text-navy-700 dark:text-white font-bold focus:ring-2 focus:ring-primary-500/20 transition-all appearance-none cursor-pointer"
                            >
                                <option value="es">Español (Perú)</option>
                                <option value="en">English (US)</option>
                            </select>

                            <div className="pt-4 flex justify-end">
                                <Button 
                                    onClick={handleUpdatePreferences} 
                                    className="bg-primary-500 hover:bg-primary-600 text-white rounded-xl px-8 py-4 font-bold shadow-lg shadow-primary-500/20"
                                    isLoading={isUpdatingPreferences}
                                    leftIcon={<CheckCircle className="w-4 h-4" />}
                                >
                                    Guardar Preferencias
                                </Button>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="space-y-8">
                    {/* Seguridad - Cambiar contraseña */}
                    <Card className="rounded-[32px] border-none shadow-xl bg-white dark:bg-navy-900 overflow-hidden h-full">
                        <CardHeader className="p-8 pb-4">
                            <CardTitle className="flex items-center gap-3 text-xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">
                                <div className="p-2 bg-red-500/10 text-red-600 dark:text-red-400 rounded-xl">
                                    <Lock className="w-5 h-5" />
                                </div>
                                Seguridad de la Cuenta
                            </CardTitle>
                            <CardDescription className="text-gray-500 dark:text-gray-400 font-medium">
                                Actualiza tu contraseña regularmente para mayor protección
                            </CardDescription>
                        </CardHeader>
                        <CardContent className="p-8 pt-4">
                            <form onSubmit={handlePasswordChange} className="space-y-6">
                                {passwordError && (
                                    <Alert variant="error" className="rounded-2xl border-none bg-red-50 dark:bg-red-900/20 text-red-600 dark:text-red-400">
                                        <AlertCircle className="w-4 h-4" />
                                        <span className="font-bold">{passwordError}</span>
                                    </Alert>
                                )}
                                {passwordSuccess && (
                                    <Alert variant="success" className="rounded-2xl border-none bg-green-50 dark:bg-green-900/20 text-green-600 dark:text-green-400">
                                        <CheckCircle className="w-4 h-4" />
                                        <span className="font-bold">{passwordSuccess}</span>
                                    </Alert>
                                )}
                                <div className="space-y-4">
                                    <Input
                                        label="Contraseña actual"
                                        type="password"
                                        placeholder="••••••••"
                                        value={passwordData.old_password}
                                        onChange={(e) => setPasswordData({ ...passwordData, old_password: e.target.value })}
                                        className="bg-gray-50 dark:bg-navy-800 border-none rounded-2xl py-4"
                                        required
                                    />
                                    <Input
                                        label="Nueva contraseña"
                                        type="password"
                                        placeholder="••••••••"
                                        value={passwordData.new_password}
                                        onChange={(e) => setPasswordData({ ...passwordData, new_password: e.target.value })}
                                        className="bg-gray-50 dark:bg-navy-800 border-none rounded-2xl py-4"
                                        required
                                    />
                                    <Input
                                        label="Confirmar nueva contraseña"
                                        type="password"
                                        placeholder="••••••••"
                                        value={passwordData.new_password_confirm}
                                        onChange={(e) => setPasswordData({ ...passwordData, new_password_confirm: e.target.value })}
                                        className="bg-gray-50 dark:bg-navy-800 border-none rounded-2xl py-4"
                                        required
                                    />
                                </div>
                                <Button 
                                    type="submit" 
                                    className="w-full bg-navy-700 dark:bg-primary-500 hover:bg-navy-800 dark:hover:bg-primary-600 text-white rounded-2xl py-6 font-bold shadow-xl transition-all"
                                    isLoading={isChangingPassword}
                                    leftIcon={<Shield className="w-5 h-5" />}
                                >
                                    Actualizar Contraseña
                                </Button>
                            </form>
                        </CardContent>
                    </Card>
                </div>
            </div>
        </div>
    );
}
