'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { Table } from '@/components/ui/Table';
import { Button } from '@/components/ui/Button';
import { Badge } from '@/components/ui/Badge';
import { Avatar } from '@/components/ui/Avatar';
import { Input } from '@/components/ui/Input';
import { Search, Filter, MoreHorizontal, Edit, Trash2, Ban } from 'lucide-react';
import { usersAPI } from '@/services/api/users.api';
import { User } from '@/types';
import { formatDate } from '@/utils/formatters';
import { Modal } from '@/components/ui/Modal';
import { Select } from '@/components/ui/Select';
import toast from 'react-hot-toast';
import Link from 'next/link';
import { cn } from '@/utils/helpers';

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
                const first_name = (document.querySelector('input[name="first_name"]') as HTMLInputElement)?.value;
                const last_name = (document.querySelector('input[name="last_name"]') as HTMLInputElement)?.value;
                const email = (document.querySelector('input[name="email"]') as HTMLInputElement)?.value;
                const user_type = (document.querySelector('select[name="user_type"]') as HTMLSelectElement)?.value;

                await usersAPI.updateUserInfo(selectedUser.id, {
                    first_name,
                    last_name,
                    email,
                    user_type: user_type as any
                });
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
            console.error('Error in user action:', error);
            toast.error('Error al procesar la acción');
        }
    };

    const columns = [
        {
            key: 'full_name',
            title: 'Usuario',
            render: (value: string, record: User) => (
                <div className="flex items-center gap-4">
                    <div className="relative group">
                        <Avatar name={record.full_name} src={record.profile_image} size="md" className="border-2 border-white dark:border-navy-800 shadow-sm transition-transform group-hover:scale-110" />
                        <div className={cn(
                            "absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-2 border-white dark:border-navy-900",
                            record.is_active ? "bg-green-500" : "bg-red-500"
                        )}></div>
                    </div>
                    <Link href={`/admin/users/${record.id}`} className="group/link">
                        <div className="flex flex-col">
                            <p className="font-black text-navy-700 dark:text-white transition-colors group-hover/link:text-blue-600 dark:group-hover/link:text-blue-400 leading-none">{record.full_name}</p>
                            <p className="text-[10px] font-bold text-gray-400 dark:text-gray-500 mt-1 uppercase tracking-wider">{record.email}</p>
                        </div>
                    </Link>
                </div>
            ),
        },
        {
            key: 'document_number',
            title: 'Identidad',
            render: (value: string, record: User) => (
                <div className="flex flex-col">
                    <span className="text-xs font-black text-navy-700 dark:text-gray-300 transition-colors uppercase tracking-widest">{record.document_type}</span>
                    <span className="text-[11px] font-mono font-bold text-gray-400 dark:text-gray-500 mt-0.5">{value}</span>
                </div>
            ),
        },
        {
            key: 'user_type',
            title: 'Rol de Usuario',
            render: (value: string) => {
                const roles: Record<string, { label: string; variant: 'primary' | 'success' | 'warning' | 'info' | 'danger' | 'secondary' | 'default' }> = {
                    ADMIN: { label: 'Administrador', variant: 'danger' },
                    STAFF: { label: 'Staff', variant: 'primary' },
                    INSTRUCTOR: { label: 'Instructor', variant: 'warning' },
                    PARTICIPANT: { label: 'Participante', variant: 'info' },
                };
                const role = roles[value] || { label: value, variant: 'default' };
                return <Badge variant={role.variant} size="sm">{role.label}</Badge>;
            },
        },
        {
            key: 'date_joined',
            title: 'Fecha Registro',
            render: (value: string) => (
                <div className="flex flex-col">
                    <span className="text-xs font-bold text-navy-700 dark:text-gray-300 transition-colors">{formatDate(value)}</span>
                    <span className="text-[10px] font-black text-gray-400 dark:text-gray-500 mt-0.5 uppercase tracking-tighter">Hace poco</span>
                </div>
            ),
        },
        {
            key: 'actions',
            title: 'Acciones',
            render: (_: any, record: User) => (
                <div className="flex items-center gap-1">
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleEditUser(record)}
                        className="w-10 h-10 p-0 rounded-xl hover:bg-blue-50 dark:hover:bg-blue-900/20 text-blue-600 dark:text-blue-400"
                    >
                        <Edit className="w-4 h-4" />
                    </Button>
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleBanUser(record)}
                        className="w-10 h-10 p-0 rounded-xl hover:bg-yellow-50 dark:hover:bg-yellow-900/20 text-yellow-600 dark:text-yellow-400"
                    >
                        <Ban className="w-4 h-4" />
                    </Button>
                    <Button 
                        size="sm" 
                        variant="ghost" 
                        onClick={() => handleDeleteUser(record)}
                        className="w-10 h-10 p-0 rounded-xl hover:bg-red-50 dark:hover:bg-red-900/20 text-red-600 dark:text-red-400"
                    >
                        <Trash2 className="w-4 h-4" />
                    </Button>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-10 pb-20">
            {/* Header */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Gestión de Personal</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Usuarios</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Administra el directorio completo de usuarios, roles y permisos de acceso al sistema.</p>
                </div>
            </div>

            {/* Búsqueda y Filtros */}
            <Card className="rounded-[32px] dark:bg-navy-900 border-gray-50 dark:border-navy-800 transition-colors shadow-2xl shadow-navy-900/5">
                <CardContent className="p-6">
                    <div className="flex flex-col md:flex-row gap-4">
                        <div className="flex-1 relative group">
                            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400 group-focus-within:text-blue-600 transition-colors" />
                            <Input
                                placeholder="Buscar por nombre, email o número de documento..."
                                value={searchTerm}
                                onChange={(e) => setSearchTerm(e.target.value)}
                                className="pl-12 py-3 bg-gray-50 dark:bg-navy-800/50 border-transparent dark:border-navy-700 rounded-2xl transition-all focus:bg-white dark:focus:bg-navy-800"
                            />
                        </div>
                        <Button 
                            variant="outline" 
                            className="rounded-2xl border-gray-100 dark:border-navy-700 text-gray-500 dark:text-gray-400 hover:bg-white dark:hover:bg-navy-800 px-6"
                            leftIcon={<Filter className="w-4 h-4" />}
                        >
                            Filtros Avanzados
                        </Button>
                    </div>
                </CardContent>
            </Card>

            {/* Tabla de usuarios */}
            <div className="relative">
                <div className="absolute inset-0 bg-blue-600/5 blur-3xl rounded-full -z-10"></div>
                <Card className="rounded-[40px] dark:bg-navy-900 border-gray-50 dark:border-navy-800 transition-all shadow-2xl overflow-hidden">
                    <CardContent className="p-0">
                        <Table
                            columns={columns}
                            data={filteredUsers}
                            loading={isLoading}
                            emptyMessage="No se encontraron usuarios en el sistema"
                        />
                    </CardContent>
                </Card>
            </div>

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
                    <p className="dark:text-gray-300">¿Estás seguro de que deseas eliminar a <strong>{selectedUser?.full_name}</strong>? Esta acción no se puede deshacer.</p>
                )}
                {modalType === 'ban' && (
                    <p className="dark:text-gray-300">¿Estás seguro de que deseas desactivar a <strong>{selectedUser?.full_name}</strong>? El usuario no podrá acceder a la plataforma.</p>
                )}
                {modalType === 'edit' && (
                    <div className="space-y-4">
                        <Input label="Nombres" name="first_name" defaultValue={selectedUser?.first_name} />
                        <Input label="Apellidos" name="last_name" defaultValue={selectedUser?.last_name} />
                        <Input label="Email" name="email" defaultValue={selectedUser?.email} />
                        <Select
                            label="Rol"
                            name="user_type"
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
