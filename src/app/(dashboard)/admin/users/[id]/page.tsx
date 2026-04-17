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
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                            <Mail className="w-5 h-5 text-primary-500 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500">Correo electrónico</p>
                                <p className="font-medium">{user.email}</p>
                                {user.email_verified && (
                                    <Badge variant="success" size="sm">Verificado</Badge>
                                )}
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                            <Phone className="w-5 h-5 text-primary-500 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500">Teléfono</p>
                                <p className="font-medium">{user.phone || 'No registrado'}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                            <FileText className="w-5 h-5 text-primary-500 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500">Documento</p>
                                <p className="font-medium">{user.document_type}: {user.document_number}</p>
                            </div>
                        </div>
                        <div className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                            <Calendar className="w-5 h-5 text-primary-500 mt-0.5" />
                            <div>
                                <p className="text-xs text-gray-500">Miembro desde</p>
                                <p className="font-medium">{formatDate(user.date_joined)}</p>
                            </div>
                        </div>
                    </div>

                    {user.user_type === 'INSTRUCTOR' && (
                        <div className="border-t pt-4">
                            <h3 className="font-semibold text-gray-900 mb-3">Información Profesional</h3>
                            <div className="space-y-3">
                                {user.professional_title && (
                                    <div className="flex items-start gap-3">
                                        <Award className="w-4 h-4 text-primary-500 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500">Título profesional</p>
                                            <p>{user.professional_title}</p>
                                        </div>
                                    </div>
                                )}
                                {user.specialization && (
                                    <div className="flex items-start gap-3">
                                        <Shield className="w-4 h-4 text-primary-500 mt-0.5" />
                                        <div>
                                            <p className="text-xs text-gray-500">Especialización</p>
                                            <p>{user.specialization}</p>
                                        </div>
                                    </div>
                                )}
                                {user.biography && (
                                    <div>
                                        <p className="text-xs text-gray-500">Biografía</p>
                                        <p className="text-sm mt-1">{user.biography}</p>
                                    </div>
                                )}
                            </div>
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
                        <p className="text-center text-gray-500 py-8">No hay actividades registradas</p>
                    ) : (
                        activities.map((activity) => (
                            <div key={activity.id} className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg">
                                <div className="w-8 h-8 bg-gray-200 rounded-full flex items-center justify-center flex-shrink-0">
                                    <Shield className="w-4 h-4 text-gray-600" />
                                </div>
                                <div className="flex-1">
                                    <div className="flex justify-between items-start">
                                        <div>
                                            <p className="font-medium text-gray-900">{activity.activity_type_display}</p>
                                            <p className="text-sm text-gray-600">{activity.description}</p>
                                        </div>
                                        <p className="text-xs text-gray-400">{formatDate(activity.timestamp)}</p>
                                    </div>
                                    <p className="text-xs text-gray-400 mt-1">IP: {activity.ip_address}</p>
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
                >
                    Volver
                </Button>
                <div className="flex gap-2">
                    <Button variant="outline" onClick={() => setEditModalOpen(true)} leftIcon={<Edit className="w-4 h-4" />}>
                        Editar
                    </Button>
                    <Button variant="outline" onClick={handleToggleStatus} className={user.is_active ? 'text-yellow-600' : 'text-green-600'}>
                        {user.is_active ? 'Desactivar' : 'Activar'}
                    </Button>
                    <Button variant="danger" onClick={handleDeleteUser} leftIcon={<Trash2 className="w-4 h-4" />}>
                        Eliminar
                    </Button>
                </div>
            </div>

            {/* Perfil del usuario */}
            <Card>
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row items-center gap-6">
                        <Avatar src={user.profile_image} name={user.full_name} size="xl" />
                        <div className="text-center md:text-left">
                            <div className="flex flex-wrap items-center gap-2 justify-center md:justify-start">
                                <h1 className="text-2xl font-bold text-gray-900">{user.full_name}</h1>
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
                            <p className="text-gray-500 mt-1">{user.email}</p>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Tabs */}
            <Card>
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
