'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { Search, Filter, MoreHorizontal, UserPlus, Edit, Trash2, Ban } from 'lucide-react';
import { usersAPI } from '@/services/api/users.api';
import { User } from '@/types';
import { formatDate } from '@/utils/formatters';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import toast from 'react-hot-toast';

export default function AdminUsersPage() {
    const [users, setUsers] = useState<User[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [searchTerm, setSearchTerm] = useState('');
    const [selectedUser, setSelectedUser] = useState<User | null>(null);
    const [modalOpen, setModalOpen] = useState(false);
    const [modalType, setModalType] = useState<'edit' | 'delete' | 'ban'>('edit');

    useEffect(() => {
        fetchUsers();
    }, []);

    const fetchUsers = async () => {
        setIsLoading(true);
        try {
            const response = await usersAPI.getUsers();
            setUsers(Array.isArray(response) ? response : []);
        } catch (error) {
            toast.error('Error al cargar usuarios');
            setUsers([]);
        } finally {
            setIsLoading(false);
        }
    };

    const filteredUsers = (users || []).filter(user =>
        user.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.document_number.includes(searchTerm)
    );

    const handleEditUser = (user: User) => {
        setSelectedUser(user);
        setModalType('edit');
        setModalOpen(true);
    };

    const handleDeleteUser = (user: User) => {
        setSelectedUser(user);
        setModalType('delete');
        setModalOpen(true);
    };

    const handleBanUser = (user: User) => {
        setSelectedUser(user);
        setModalType('ban');
        setModalOpen(true);
    };

    const confirmAction = async () => {
        if (!selectedUser) return;

        try {
            if (modalType === 'edit') {
                // Lógica de edición
                toast.success('Usuario actualizado');
            } else if (modalType === 'delete') {
                await usersAPI.deleteUser(selectedUser.id);
                toast.success('Usuario eliminado');
            } else if (modalType === 'ban') {
                await usersAPI.updateUser(selectedUser.id, { is_active: false });
                toast.success('Usuario desactivado');
            }
            fetchUsers();
            setModalOpen(false);
            setSelectedUser(null);
        } catch (error) {
            toast.error('Error al procesar la acción');
        }
    };

    const columns = [
        {
            key: 'full_name',
            title: 'Usuario',
            render: (value: string, record: User) => (
                <div className="flex items-center gap-3">
                    <Avatar name={record.full_name} size="sm" />
                    <div>
                        <p className="font-medium text-gray-900">{record.full_name}</p>
                        <p className="text-xs text-gray-500">{record.email}</p>
                    </div>
                </div>
            ),
        },
        {
            key: 'document_number',
            title: 'Documento',
            render: (value: string) => <span className="font-mono text-sm">{value}</span>,
        },
        {
            key: 'user_type',
            title: 'Rol',
            render: (value: string) => {
                const roles: Record<string, { label: string; variant: 'primary' | 'success' | 'warning' | 'info' | 'danger' | 'secondary' | 'default' }> = {
                    ADMIN: { label: 'Administrador', variant: 'danger' },
                    STAFF: { label: 'Staff', variant: 'primary' },
                    INSTRUCTOR: { label: 'Instructor', variant: 'warning' },
                    PARTICIPANT: { label: 'Participante', variant: 'info' },
                };
                const role = roles[value] || { label: value, variant: 'default' };
                return <Badge variant={role.variant}>{role.label}</Badge>;
            },
        },
        {
            key: 'is_active',
            title: 'Estado',
            render: (value: boolean) => (
                <Badge variant={value ? 'success' : 'danger'}>
                    {value ? 'Activo' : 'Inactivo'}
                </Badge>
            ),
        },
        {
            key: 'date_joined',
            title: 'Registro',
            render: (value: string) => formatDate(value),
        },
        {
            key: 'actions',
            title: 'Acciones',
            render: (_: any, record: User) => (
                <div className="flex gap-2">
                    <Button size="sm" variant="ghost" onClick={() => handleEditUser(record)}>
                        <Edit className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" onClick={() => handleBanUser(record)}>
                        <Ban className="w-4 h-4" />
                    </Button>
                    <Button size="sm" variant="ghost" className="text-red-600" onClick={() => handleDeleteUser(record)}>
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            {/* Header */}
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                <h1 className="text-2xl font-bold text-gray-900">Usuarios</h1>
                <Button variant="primary" leftIcon={<UserPlus className="w-4 h-4" />}>
                    Nuevo Usuario
                </Button>
            </div>

            {/* Búsqueda */}
            <Card>
                <CardContent className="p-4">
                    <div className="flex gap-3">
                        <div className="flex-1 relative">
                            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                            <Input
                                placeholder="Buscar por nombre, email o DNI..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-9"
                            />
                        </div>
                        <Button variant="outline" leftIcon={<Filter className="w-4 h-4" />}>
                            Filtros
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Tabla de usuarios */}
            <Card>
                <CardContent className="p-0">
                    <Table
                        columns={columns}
                        data={filteredUsers}
                        loading={isLoading}
                        emptyMessage="No se encontraron usuarios"
                    />
                </CardContent>
            </Card>

            {/* Modal de confirmación */}
            <Modal
                isOpen={modalOpen}
                onClose={() => setModalOpen(false)}
                title={
                    modalType === 'edit' ? 'Editar Usuario' :
                        modalType === 'delete' ? 'Eliminar Usuario' : 'Desactivar Usuario'
                }
                size="sm"
                footer={
                    <div className="flex justify-end gap-3">
                        <Button variant="outline" onClick={() => setModalOpen(false)}>
                            Cancelar
                        </Button>
                        <Button
                            variant={modalType === 'delete' ? 'danger' : 'primary'}
                            onClick={confirmAction}
                        >
                            {modalType === 'edit' ? 'Guardar' : 'Confirmar'}
                        </Button>
                    </div>
                }
            >
                {modalType === 'delete' && (
                    <p>¿Estás seguro de que deseas eliminar a <strong>{selectedUser?.full_name}</strong>? Esta acción no se puede deshacer.</p>
                )}
                {modalType === 'ban' && (
                    <p>¿Estás seguro de que deseas desactivar a <strong>{selectedUser?.full_name}</strong>? El usuario no podrá acceder a la plataforma.</p>
                )}
                {modalType === 'edit' && (
                    <div className="space-y-4">
                        <Input label="Nombres" defaultValue={selectedUser?.first_name} />
                        <Input label="Apellidos" defaultValue={selectedUser?.last_name} />
                        <Input label="Email" defaultValue={selectedUser?.email} />
                        <Select
                            label="Rol"
                            options={[
                                { value: 'PARTICIPANT', label: 'Participante' },
                                { value: 'INSTRUCTOR', label: 'Instructor' },
                                { value: 'STAFF', label: 'Staff' },
                                { value: 'ADMIN', label: 'Administrador' },
                            ]}
                            defaultValue={selectedUser?.user_type}
                        />
                    </div>
                )}
            </Modal>
        </div>
    );
}
