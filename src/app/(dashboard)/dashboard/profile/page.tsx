'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { ProfileForm } from '@/components/forms/ProfileForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Camera, Mail, Phone, Calendar, Award, Shield, Settings } from 'lucide-react';
import { formatDate } from '@/utils/formatters';
import Link from 'next/link';

export default function ProfilePage() {
    const { user, updateProfile, isLoading } = useAuth();
    const [error, setError] = useState<string | null>(null);
    const [success, setSuccess] = useState<string | null>(null);

    const handleSubmit = async (data: any) => {
        setError(null);
        setSuccess(null);
        try {
            await updateProfile(data);
            setSuccess('Perfil actualizado correctamente');
        } catch (err: any) {
            setError(err.message || 'Error al actualizar el perfil');
        }
    };

    if (!user) return null;

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="space-y-1">
                <div className="flex items-center gap-2 mb-2">
                    <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                    <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Gestión de Perfil</span>
                </div>
                <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Mi Perfil</h1>
                <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Actualiza tu información personal y profesional para mantener tu perfil al día.</p>
            </div>

            {/* Cabecera del perfil */}
            <div className="bg-white dark:bg-navy-900 rounded-[48px] p-2 shadow-2xl shadow-navy-900/10 border border-gray-100 dark:border-navy-800 transition-all overflow-hidden group">
                <div className="bg-gray-50/50 dark:bg-navy-800/30 rounded-[40px] p-8 md:p-12 relative overflow-hidden">
                    {/* Elementos decorativos de fondo */}
                    <div className="absolute top-0 right-0 w-96 h-96 bg-primary-500/5 rounded-full blur-3xl -mr-32 -mt-32 transition-transform duration-700 group-hover:scale-110"></div>
                    <div className="absolute bottom-0 left-0 w-64 h-64 bg-primary-500/5 rounded-full blur-3xl -ml-32 -mb-32 transition-transform duration-700 group-hover:scale-110"></div>

                    <div className="relative flex flex-col md:flex-row items-center gap-10">
                        {/* Avatar Section */}
                        <div className="relative group/avatar">
                            <div className="absolute inset-0 bg-primary-500 rounded-full blur-2xl opacity-20 group-hover/avatar:opacity-40 transition-opacity"></div>
                            <Avatar
                                src={user.profile_image}
                                name={user.full_name}
                                size="xl"
                                className="w-40 h-40 border-8 border-white dark:border-navy-900 shadow-2xl relative z-10 transition-transform duration-500 group-hover/avatar:scale-[1.02]"
                            />
                            <button className="absolute bottom-2 right-2 bg-primary-500 text-white rounded-2xl p-3 shadow-xl hover:bg-primary-600 transition-all z-20 hover:scale-110 active:scale-95 border-4 border-white dark:border-navy-900">
                                <Camera className="w-5 h-5" />
                            </button>
                        </div>

                        {/* Info Section */}
                        <div className="text-center md:text-left flex-1">
                            <div className="space-y-2">
                                <div className="flex flex-wrap items-center justify-center md:justify-start gap-3 mb-2">
                                    <Badge variant="primary" rounded className="font-black text-[10px] px-4 py-1.5 uppercase tracking-[0.2em] shadow-sm border-none">
                                        {user.user_type === 'ADMIN' && 'Administrador'}
                                        {user.user_type === 'STAFF' && 'Personal'}
                                        {user.user_type === 'INSTRUCTOR' && 'Instructor'}
                                        {user.user_type === 'PARTICIPANT' && 'Participante'}
                                    </Badge>
                                    {user.email_verified && (
                                        <Badge variant="success" rounded className="font-black text-[10px] px-4 py-1.5 uppercase tracking-[0.2em] shadow-sm flex items-center gap-2 border-none">
                                            <span className="w-2 h-2 bg-current rounded-full animate-pulse"></span>
                                            Cuenta Verificada
                                        </Badge>
                                    )}
                                </div>
                                <h2 className="text-4xl md:text-6xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">
                                    {user.full_name}
                                </h2>
                                <div className="flex flex-col md:flex-row items-center gap-2 md:gap-6 pt-2">
                                    <div className="flex items-center gap-2 text-gray-400 dark:text-navy-500 font-bold text-sm">
                                        <Mail className="w-4 h-4 text-primary-500" />
                                        <span className="dark:text-navy-300">{user.email}</span>
                                    </div>
                                    <div className="hidden md:block w-1.5 h-1.5 bg-gray-200 dark:bg-navy-800 rounded-full"></div>
                                    <div className="flex items-center gap-2 text-gray-400 dark:text-navy-500 font-bold text-sm">
                                        <Shield className="w-4 h-4 text-primary-500" />
                                        <span className="dark:text-navy-300">ID: {user.document_number}</span>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Quick Action */}
                        <div className="hidden xl:block">
                            <Link href="/dashboard/settings">
                                <Button 
                                    variant="ghost"
                                    className="rounded-2xl px-8 py-5 bg-white dark:bg-navy-950 text-navy-700 dark:text-white border-2 border-gray-100 dark:border-navy-800 hover:border-primary-500 hover:text-primary-500 transition-all font-black uppercase tracking-widest text-[10px] shadow-xl shadow-navy-900/5 active:scale-95 group/btn"
                                    leftIcon={<Settings className="w-4 h-4 text-primary-500 group-hover/btn:rotate-90 transition-all duration-500" />}
                                >
                                    Configurar Perfil
                                </Button>
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Información rápida */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card className="dark:bg-navy-900 border-none shadow-lg">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary-50 dark:bg-primary-500/10 rounded-2xl flex items-center justify-center">
                            <Mail className="w-6 h-6 text-primary-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest leading-none mb-1">Correo</p>
                            <p className="text-sm font-bold text-navy-700 dark:text-gray-300 truncate max-w-[150px]">{user.email}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="dark:bg-navy-900 border-none shadow-lg">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary-50 dark:bg-primary-500/10 rounded-2xl flex items-center justify-center">
                            <Phone className="w-6 h-6 text-primary-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest leading-none mb-1">Celular</p>
                            <p className="text-sm font-bold text-navy-700 dark:text-gray-300">{user.phone || 'No registrado'}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="dark:bg-navy-900 border-none shadow-lg">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary-50 dark:bg-primary-500/10 rounded-2xl flex items-center justify-center">
                            <Calendar className="w-6 h-6 text-primary-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest leading-none mb-1">Miembro desde</p>
                            <p className="text-sm font-bold text-navy-700 dark:text-gray-300">{formatDate(user.date_joined)}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card className="dark:bg-navy-900 border-none shadow-lg">
                    <CardContent className="p-6 flex items-center gap-4">
                        <div className="w-12 h-12 bg-primary-50 dark:bg-primary-500/10 rounded-2xl flex items-center justify-center">
                            <Award className="w-6 h-6 text-primary-500" />
                        </div>
                        <div>
                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest leading-none mb-1">Certificados</p>
                            <p className="text-sm font-bold text-navy-700 dark:text-gray-300">0 obtenidos</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Formulario de edición */}
            <Card className="dark:bg-navy-900 border-none shadow-xl overflow-hidden">
                <CardHeader className="p-8 pb-4 border-b border-gray-50 dark:border-navy-800">
                    <CardTitle className="text-2xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">Configuración del Perfil</CardTitle>
                </CardHeader>
                <CardContent className="p-8">
                    <ProfileForm
                        user={user}
                        onSubmit={handleSubmit}
                        isLoading={isLoading}
                        error={error}
                        success={success}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
