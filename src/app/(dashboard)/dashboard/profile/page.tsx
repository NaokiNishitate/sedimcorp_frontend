'use client';

import React, { useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import { ProfileForm } from '@/components/forms/ProfileForm';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Avatar } from '@/components/ui/Avatar';
import { Button } from '@/components/ui/Button';
import { Camera, Mail, Phone, MapPin, Calendar, Award } from 'lucide-react';
import { formatDate } from '@/utils/formatters';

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
        <div className="space-y-6">
            {/* Cabecera del perfil */}
            <div className="bg-gradient-primary rounded-xl p-6 text-white">
                <div className="flex flex-col md:flex-row items-center gap-6">
                    <div className="relative">
                        <Avatar
                            src={user.profile_image}
                            name={user.full_name}
                            size="xl"
                            className="border-4 border-white"
                        />
                        <button className="absolute bottom-0 right-0 bg-white rounded-full p-1 shadow-lg">
                            <Camera className="w-4 h-4 text-primary-600" />
                        </button>
                    </div>
                    <div className="text-center md:text-left">
                        <h1 className="text-2xl font-bold">{user.full_name}</h1>
                        <p className="text-white/80">{user.email}</p>
                        <div className="flex flex-wrap gap-2 mt-2 justify-center md:justify-start">
                            <span className="px-2 py-1 bg-white/20 rounded-full text-sm">
                                {user.user_type === 'ADMIN' && 'Administrador'}
                                {user.user_type === 'STAFF' && 'Personal'}
                                {user.user_type === 'INSTRUCTOR' && 'Instructor'}
                                {user.user_type === 'PARTICIPANT' && 'Participante'}
                            </span>
                            {user.email_verified && (
                                <span className="px-2 py-1 bg-green-500/20 rounded-full text-sm">
                                    Verificado
                                </span>
                            )}
                        </div>
                    </div>
                </div>
            </div>

            {/* Información rápida */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <Mail className="w-5 h-5 text-primary-500" />
                        <div>
                            <p className="text-xs text-gray-500">Correo</p>
                            <p className="text-sm font-medium">{user.email}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <Phone className="w-5 h-5 text-primary-500" />
                        <div>
                            <p className="text-xs text-gray-500">Celular</p>
                            <p className="text-sm font-medium">{user.phone || 'No registrado'}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <Calendar className="w-5 h-5 text-primary-500" />
                        <div>
                            <p className="text-xs text-gray-500">Miembro desde</p>
                            <p className="text-sm font-medium">{formatDate(user.date_joined)}</p>
                        </div>
                    </CardContent>
                </Card>
                <Card>
                    <CardContent className="p-4 flex items-center gap-3">
                        <Award className="w-5 h-5 text-primary-500" />
                        <div>
                            <p className="text-xs text-gray-500">Certificados</p>
                            <p className="text-sm font-medium">0 obtenidos</p>
                        </div>
                    </CardContent>
                </Card>
            </div>

            {/* Formulario de edición */}
            <Card>
                <CardHeader>
                    <CardTitle>Editar Perfil</CardTitle>
                </CardHeader>
                <CardContent>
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
