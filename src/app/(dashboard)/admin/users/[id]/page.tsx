'use client';

import React, { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Avatar } from '@/components/ui/Avatar';
import { Badge } from '@/components/ui/Badge';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { ArrowLeft, Mail, Phone, Calendar, FileText, Award, Shield, Edit, Ban, Trash2 } from 'lucide-react';
import { usersAPI } from '@/services/api/users.api';
import { User, UserActivity } from '@/types';
import { formatDate } from '@/utils/formatters';
import toast from 'react-hot-toast';
import { Modal } from '@/components/ui/Modal';
import { Input } from '@/components/ui/Input';
import { Select } from '@/components/ui/Select';
import { cn } from '@/utils/helpers';

export default function AdminUserDetailPage() {
    const params = useParams();
    const router = useRouter();
    const [user, setUser] = useState<User | null>(null);
    const [activities, setActivities] = useState<UserActivity[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [editModalOpen, setEditModalOpen] = useState(false);
    const [editForm, setEditForm] = useState<Partial<User>>({
        first_name: '',
        last_name: '',
        email: '',
        user_type: 'PARTICIPANT',
        phone: '',
    });

    useEffect(() => {
        if (params.id) {
            fetchUser();
            fetchActivities();
        }
    }, [params.id]);

    const fetchUser = async () => {
        try {
            const response = await usersAPI.getUserById(params.id as string);
            setUser(response);
            setEditForm({
                first_name: response.first_name,
                last_name: response.last_name,
                email: response.email,
                user_type: response.user_type,
                phone: response.phone || '',
            });
        } catch (error) {
            toast.error('Error al cargar usuario');
        }
    };

    const fetchActivities = async () => {
        try {
            const response = await usersAPI.getUserActivities(params.id as string);
            setActivities(response.results);
        } catch (error) {
            console.error('Error fetching activities:', error);
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateUser = async () => {
        try {
            await usersAPI.updateUser(params.id as string, editForm as Partial<User>);
            toast.success('Usuario actualizado');
            setEditModalOpen(false);
            fetchUser();
        } catch (error) {
            toast.error('Error al actualizar usuario');
        }
    };

    const handleToggleStatus = async () => {
        if (!user) return;
        try {
            await usersAPI.updateUser(user.id, { is_active: !user.is_active });
            toast.success(user.is_active ? 'Usuario desactivado' : 'Usuario activado');
            fetchUser();
        } catch (error) {
            toast.error('Error al cambiar estado');
        }
    };

    const handleDeleteUser = async () => {
        if (!user) return;
        if (confirm('¿Estás seguro de eliminar este usuario?')) {
            try {
                await usersAPI.deleteUser(user.id);
                toast.success('Usuario eliminado');
                router.push('/admin/users');
            } catch (error) {
                toast.error('Error al eliminar usuario');
            }
        }
    };

    if (isLoading || !user) {
        return (
            <div className="flex justify-center items-center py-12">
                <div className="w-8 h-8 border-2 border-primary-500 border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    const tabs = [
        {
            key: 'info',
            label: 'Información',
            content: (
                <div className="space-y-6">
                        <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-navy-800/40 rounded-2xl border border-transparent dark:border-navy-700/50 transition-all hover:bg-gray-100 dark:hover:bg-navy-800/60 group">
                            <div className="w-10 h-10 rounded-xl bg-white dark:bg-navy-900 flex items-center justify-center shadow-sm border border-gray-100 dark:border-navy-700 transition-colors">
                                <Mail className="w-5 h-5 text-primary-500" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-navy-500 mb-0.5">Correo electrónico</p>
                                <p className="font-bold text-navy-700 dark:text-white transition-colors">{user.email}</p>
                                {user.email_verified && (
                                    <Badge variant="success" size="sm" className="mt-1">Verificado</Badge>
                                )}
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-navy-800/40 rounded-2xl border border-transparent dark:border-navy-700/50 transition-all hover:bg-gray-100 dark:hover:bg-navy-800/60 group">
                            <div className="w-10 h-10 rounded-xl bg-white dark:bg-navy-900 flex items-center justify-center shadow-sm border border-gray-100 dark:border-navy-700 transition-colors">
                                <Phone className="w-5 h-5 text-primary-500" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-navy-500 mb-0.5">Teléfono</p>
                                <p className="font-bold text-navy-700 dark:text-white transition-colors">{user.phone || 'No registrado'}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-navy-800/40 rounded-2xl border border-transparent dark:border-navy-700/50 transition-all hover:bg-gray-100 dark:hover:bg-navy-800/60 group">
                            <div className="w-10 h-10 rounded-xl bg-white dark:bg-navy-900 flex items-center justify-center shadow-sm border border-gray-100 dark:border-navy-700 transition-colors">
                                <FileText className="w-5 h-5 text-primary-500" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-navy-500 mb-0.5">Documento</p>
                                <p className="font-bold text-navy-700 dark:text-white transition-colors">{user.document_type}: {user.document_number}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-4 bg-gray-50 dark:bg-navy-800/40 rounded-2xl border border-transparent dark:border-navy-700/50 transition-all hover:bg-gray-100 dark:hover:bg-navy-800/60 group">
                            <div className="w-10 h-10 rounded-xl bg-white dark:bg-navy-900 flex items-center justify-center shadow-sm border border-gray-100 dark:border-navy-700 transition-colors">
                                <Calendar className="w-5 h-5 text-primary-500" />
                            </div>
                            <div>
                                <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-navy-500 mb-0.5">Miembro desde</p>
                                <p className="font-bold text-navy-700 dark:text-white transition-colors">{formatDate(user.date_joined)}</p>
                            </div>
                        </div>

                    {user.user_type === 'INSTRUCTOR' && (
                        <div className="border-t dark:border-navy-800 pt-6 transition-colors">
                            <h3 className="text-xs font-black uppercase tracking-[0.2em] text-navy-400 dark:text-navy-500 mb-4 transition-colors">Información Profesional</h3>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                {user.professional_title && (
                                    <div className="flex items-start gap-3 p-4 bg-blue-50/50 dark:bg-blue-900/10 rounded-2xl border border-transparent dark:border-blue-800/30 transition-all">
                                        <Award className="w-5 h-5 text-blue-600 dark:text-blue-400 mt-0.5" />
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-blue-400 dark:text-blue-500 mb-0.5">Título profesional</p>
                                            <p className="font-bold text-navy-700 dark:text-gray-200">{user.professional_title}</p>
                                        </div>
                                    </div>
                                )}
                                {user.specialization && (
                                    <div className="flex items-start gap-3 p-4 bg-emerald-50/50 dark:bg-emerald-900/10 rounded-2xl border border-transparent dark:border-emerald-800/30 transition-all">
                                        <Shield className="w-5 h-5 text-emerald-600 dark:text-emerald-400 mt-0.5" />
                                        <div>
                                            <p className="text-[10px] font-black uppercase tracking-widest text-emerald-400 dark:text-emerald-500 mb-0.5">Especialización</p>
                                            <p className="font-bold text-navy-700 dark:text-gray-200">{user.specialization}</p>
                                        </div>
                                    </div>
                                )}
                            </div>
                            {user.biography && (
                                <div className="mt-4 p-4 bg-gray-50 dark:bg-navy-800/40 rounded-2xl border border-transparent dark:border-navy-700/50">
                                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400 dark:text-navy-500 mb-2">Biografía</p>
                                    <p className="text-sm leading-relaxed text-navy-600 dark:text-gray-300 italic">"{user.biography}"</p>
                                </div>
                            )}
                        </div>
                    )}
                </div>
            ),
        },
        {
            key: 'activities',
            label: `Actividades (${activities.length})`,
            content: (
                <div className="space-y-3">
                    {activities.length === 0 ? (
                        <p className="text-center text-gray-500 dark:text-gray-400 py-8 transition-colors">No hay actividades registradas</p>
                    ) : (
                        activities.map((activity) => (
                            <div key={activity.id} className="flex items-start gap-4 p-4 bg-gray-50 dark:bg-navy-800/40 rounded-2xl border border-transparent dark:border-navy-700/50 transition-all hover:bg-gray-100 dark:hover:bg-navy-800/60 group">
                                <div className="w-10 h-10 bg-white dark:bg-navy-900 rounded-xl flex items-center justify-center flex-shrink-0 shadow-sm border border-gray-100 dark:border-navy-700 transition-colors">
                                    <Shield className="w-5 h-5 text-primary-500 group-hover:scale-110 transition-transform" />
                                </div>
                                <div className="flex-1 min-w-0">
                                    <div className="flex justify-between items-start gap-4">
                                        <div>
                                            <p className="font-bold text-navy-700 dark:text-white transition-colors">{activity.activity_type_display}</p>
                                            <p className="text-sm text-gray-500 dark:text-gray-400 transition-colors line-clamp-1 group-hover:line-clamp-none">{activity.description}</p>
                                        </div>
                                        <div className="text-right flex-shrink-0">
                                            <p className="text-[10px] font-black text-gray-400 dark:text-navy-500 uppercase tracking-widest">{formatDate(activity.timestamp)}</p>
                                            <p className="text-[10px] font-bold text-primary-400 dark:text-blue-500 mt-0.5">IP: {activity.ip_address}</p>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <Button
                    variant="ghost"
                    onClick={() => router.back()}
                    leftIcon={<ArrowLeft className="w-4 h-4" />}
                    className="dark:text-gray-300 dark:hover:bg-navy-800 transition-colors"
                >
                    Volver
                </Button>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setEditModalOpen(true)} leftIcon={<Edit className="w-4 h-4" />}>
                        Editar
                    </Button>
                    <Button 
                        variant="outline" 
                        onClick={handleToggleStatus} 
                        className={cn(
                            "font-bold",
                            user.is_active 
                                ? 'text-amber-600 border-amber-200 hover:bg-amber-50 dark:text-amber-400 dark:border-amber-900/50 dark:hover:bg-amber-950/30' 
                                : 'text-emerald-600 border-emerald-200 hover:bg-emerald-50 dark:text-emerald-400 dark:border-emerald-900/50 dark:hover:bg-emerald-950/30'
                        )}
                    >
                        {user.is_active ? 'Desactivar Usuario' : 'Activar Usuario'}
                    </Button>
                    <Button variant="danger" onClick={handleDeleteUser} leftIcon={<Trash2 className="w-4 h-4" />}>
                        Eliminar
                    </Button>
                </div>
            </div>

            {/* Perfil del usuario */}
            <Card className="dark:bg-navy-900 border-gray-100 dark:border-navy-800 transition-colors">
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <Avatar src={user.profile_image} name={user.full_name} size="xl" />
                        <div className="text-center md:text-left">
                            <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start">
                                <h1 className="text-2xl font-bold text-gray-900 dark:text-white transition-colors">{user.full_name}</h1>
                                <Badge variant={user.user_type === 'ADMIN' ? 'danger' : user.user_type === 'STAFF' ? 'primary' : user.user_type === 'INSTRUCTOR' ? 'warning' : 'info'}>
                                    {user.user_type === 'ADMIN' && 'Administrador'}
                                    {user.user_type === 'STAFF' && 'Staff'}
                                    {user.user_type === 'INSTRUCTOR' && 'Instructor'}
                                    {user.user_type === 'PARTICIPANT' && 'Participante'}
                                </Badge>
                                <Badge variant={user.is_active ? 'success' : 'danger'}>
                                    {user.is_active ? 'Activo' : 'Inactivo'}
                                </Badge>
                            </div>
                            <p className="text-gray-500 dark:text-gray-400 mt-1 transition-colors">{user.email}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Tabs */}
            <Card className="dark:bg-navy-900 border-gray-100 dark:border-navy-800 transition-colors">
                <CardContent className="p-0">
                    <Tabs tabs={tabs} defaultActiveKey="info" />
                </CardContent>
            </Card>

            {/* Modal de edición */}
            <Modal
                isOpen={editModalOpen}
                onClose={() => setEditModalOpen(false)}
                title="Editar Usuario"
                size="md"
                footer={
                    <div className="flex justify-end gap-3">
                        <Button variant="outline" onClick={() => setEditModalOpen(false)}>Cancelar</Button>
                        <Button variant="primary" onClick={handleUpdateUser}>Guardar</Button>
                    </div>
                }
            >
                <div className="space-y-4">
                    <Input
                        label="Nombres"
                        value={editForm.first_name}
                        onChange={(e) => setEditForm({ ...editForm, first_name: e.target.value })}
                    />
                    <Input
                        label="Apellidos"
                        value={editForm.last_name}
                        onChange={(e) => setEditForm({ ...editForm, last_name: e.target.value })}
                    />
                    <Input
                        label="Email"
                        type="email"
                        value={editForm.email}
                        onChange={(e) => setEditForm({ ...editForm, email: e.target.value })}
                    />
                    <Input
                        label="Teléfono"
                        value={editForm.phone ?? ''}
                        onChange={(e) => setEditForm({ ...editForm, phone: e.target.value })}
                    />
                    <Select
                        label="Rol"
                        options={[
                            { value: 'PARTICIPANT', label: 'Participante' },
                            { value: 'INSTRUCTOR', label: 'Instructor' },
                            { value: 'STAFF', label: 'Staff' },
                            { value: 'ADMIN', label: 'Administrador' },
                        ]}
                        value={editForm.user_type ?? ''}
                        onChange={(e) => setEditForm({ ...editForm, user_type: e.target.value as any })}
                    />
                </div>
            </Modal>
        </div>
    );
}
