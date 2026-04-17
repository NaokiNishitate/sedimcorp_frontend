'use client';

import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import { Tabs, TabPanel } from '@/components/ui/Tabs';
import { Globe, Shield, Bell, DollarSign, Mail, Database, Save } from 'lucide-react';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
    const [generalSettings, setGeneralSettings] = useState({
        site_name: 'SEDIMCORP',
        site_description: 'Plataforma de certificación digital',
        contact_email: 'info@sedimcorp.com',
        contact_phone: '+51 999 999 999',
    });

    const [paymentSettings, setPaymentSettings] = useState({
        yape_phone: '999999999',
        plin_phone: '999999999',
        izipay_enabled: true,
        transfer_enabled: true,
    });

    const [securitySettings, setSecuritySettings] = useState({
        two_factor_auth: false,
        session_timeout: 60,
        max_login_attempts: 5,
    });

    const [notificationSettings, setNotificationSettings] = useState({
        email_notifications: true,
        payment_notifications: true,
        certificate_notifications: true,
        marketing_emails: false,
    });

    const handleSaveGeneral = () => {
        toast.success('Configuración general guardada');
    };

    const handleSavePayment = () => {
        toast.success('Configuración de pagos guardada');
    };

    const handleSaveSecurity = () => {
        toast.success('Configuración de seguridad guardada');
    };

    const handleSaveNotifications = () => {
        toast.success('Configuración de notificaciones guardada');
    };

    const tabs = [
        {
            key: 'general',
            label: 'General',
            content: (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Nombre del sitio"
                            value={generalSettings.site_name}
                            onChange={(e) => setGeneralSettings({ ...generalSettings, site_name: e.target.value })}
                        />
                        <div className="md:col-span-2">
                            <Input
                                label="Descripción"
                                value={generalSettings.site_description}
                                onChange={(e) => setGeneralSettings({ ...generalSettings, site_description: e.target.value })}
                            />
                        </div>
                        <Input
                            label="Email de contacto"
                            type="email"
                            value={generalSettings.contact_email}
                            onChange={(e) => setGeneralSettings({ ...generalSettings, contact_email: e.target.value })}
                        />
                        <Input
                            label="Teléfono de contacto"
                            value={generalSettings.contact_phone}
                            onChange={(e) => setGeneralSettings({ ...generalSettings, contact_phone: e.target.value })}
                        />
                    </div>
                    <div className="flex justify-end">
                        <Button variant="primary" onClick={handleSaveGeneral} leftIcon={<Save className="w-4 h-4" />}>
                            Guardar cambios
                        </Button>
                    </div>
                </div>
            ),
        },
        {
            key: 'payments',
            label: 'Pagos',
            content: (
                <div className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input
                            label="Número Yape"
                            value={paymentSettings.yape_phone}
                            onChange={(e) => setPaymentSettings({ ...paymentSettings, yape_phone: e.target.value })}
                        />
                        <Input
                            label="Número Plin"
                            value={paymentSettings.plin_phone}
                            onChange={(e) => setPaymentSettings({ ...paymentSettings, plin_phone: e.target.value })}
                        />
                        <div className="flex items-center justify-between">
                            <span>Habilitar pagos con Izipay</span>
                            <Switch
                                checked={paymentSettings.izipay_enabled}
                                onCheckedChange={(checked) => setPaymentSettings({ ...paymentSettings, izipay_enabled: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <span>Habilitar transferencias bancarias</span>
                            <Switch
                                checked={paymentSettings.transfer_enabled}
                                onCheckedChange={(checked) => setPaymentSettings({ ...paymentSettings, transfer_enabled: checked })}
                            />
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <Button variant="primary" onClick={handleSavePayment} leftIcon={<Save className="w-4 h-4" />}>
                            Guardar cambios
                        </Button>
                    </div>
                </div>
            ),
        },
        {
            key: 'security',
            label: 'Seguridad',
            content: (
                <div className="space-y-6">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900">Autenticación de dos factores</p>
                                <p className="text-sm text-gray-500">Requerir código adicional al iniciar sesión</p>
                            </div>
                            <Switch
                                checked={securitySettings.two_factor_auth}
                                onCheckedChange={(checked) => setSecuritySettings({ ...securitySettings, two_factor_auth: checked })}
                            />
                        </div>
                        <Input
                            label="Tiempo de sesión (minutos)"
                            type="number"
                            value={securitySettings.session_timeout}
                            onChange={(e) => setSecuritySettings({ ...securitySettings, session_timeout: parseInt(e.target.value) })}
                        />
                        <Input
                            label="Intentos máximos de login"
                            type="number"
                            value={securitySettings.max_login_attempts}
                            onChange={(e) => setSecuritySettings({ ...securitySettings, max_login_attempts: parseInt(e.target.value) })}
                        />
                    </div>
                    <div className="flex justify-end">
                        <Button variant="primary" onClick={handleSaveSecurity} leftIcon={<Save className="w-4 h-4" />}>
                            Guardar cambios
                        </Button>
                    </div>
                </div>
            ),
        },
        {
            key: 'notifications',
            label: 'Notificaciones',
            content: (
                <div className="space-y-6">
                    <div className="space-y-4">
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900">Notificaciones por email</p>
                                <p className="text-sm text-gray-500">Enviar emails sobre actividades del sistema</p>
                            </div>
                            <Switch
                                checked={notificationSettings.email_notifications}
                                onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, email_notifications: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900">Notificaciones de pago</p>
                                <p className="text-sm text-gray-500">Alertas cuando se recibe un nuevo pago</p>
                            </div>
                            <Switch
                                checked={notificationSettings.payment_notifications}
                                onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, payment_notifications: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900">Notificaciones de certificados</p>
                                <p className="text-sm text-gray-500">Alertas de generación y validación de certificados</p>
                            </div>
                            <Switch
                                checked={notificationSettings.certificate_notifications}
                                onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, certificate_notifications: checked })}
                            />
                        </div>
                        <div className="flex items-center justify-between">
                            <div>
                                <p className="font-medium text-gray-900">Emails de marketing</p>
                                <p className="text-sm text-gray-500">Promociones y novedades de la plataforma</p>
                            </div>
                            <Switch
                                checked={notificationSettings.marketing_emails}
                                onCheckedChange={(checked) => setNotificationSettings({ ...notificationSettings, marketing_emails: checked })}
                            />
                        </div>
                    </div>
                    <div className="flex justify-end">
                        <Button variant="primary" onClick={handleSaveNotifications} leftIcon={<Save className="w-4 h-4" />}>
                            Guardar cambios
                        </Button>
                    </div>
                </div>
            ),
        },
    ];

    return (
        <div className="space-y-6">
            <h1 className="text-2xl font-bold text-gray-900">Configuración del Sistema</h1>

            <Card>
                <CardHeader>
                    <CardTitle>Configuración General</CardTitle>
                    <CardDescription>
                        Administra la configuración global de la plataforma
                    </CardDescription>
                </CardHeader>
                <CardContent>
                    <Tabs tabs={tabs} defaultActiveKey="general" />
                </CardContent>
            </Card>
        </div>
    );
}
