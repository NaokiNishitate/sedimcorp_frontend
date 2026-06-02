'use client';

import React, { useState, useEffect } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card';
import { Button } from '@/components/ui/Button';
import { Input } from '@/components/ui/Input';
import { Switch } from '@/components/ui/Switch';
import { Tabs } from '@/components/ui/Tabs';
import { Save, Loader2, Smartphone, CreditCard, Building2 } from 'lucide-react';
import { paymentsAPI } from '@/services/api/payments.api';
import { PaymentMethod } from '@/types';
import toast from 'react-hot-toast';

export default function AdminSettingsPage() {
    const [methods, setMethods] = useState<PaymentMethod[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState<string | null>(null);

    useEffect(() => {
        fetchMethods();
    }, []);

    const fetchMethods = async () => {
        setIsLoading(true);
        try {
            const data = await paymentsAPI.getPaymentMethods();
            // Asegurar que methods siempre sea un array, incluso si la API devuelve un objeto paginado
            const methodsArray = Array.isArray(data) ? data : (data as any)?.results || [];
            setMethods(methodsArray);
        } catch (error) {
            console.error('Error fetching payment methods:', error);
            toast.error('Error al cargar los métodos de pago');
            setMethods([]);
        } finally {
            setIsLoading(false);
        }
    };

    const handleUpdateMethod = async (code: string, data: Partial<PaymentMethod>) => {
        setIsSaving(code);
        try {
            await paymentsAPI.updatePaymentMethod(code, data);
            toast.success('Método de pago actualizado');
            await fetchMethods();
        } catch (error) {
            console.error('Error updating method:', error);
            toast.error('Error al actualizar');
        } finally {
            setIsSaving(null);
        }
    };

    const handleConfigChange = (code: string, key: string, value: string) => {
        setMethods(prev => {
            const currentMethods = Array.isArray(prev) ? prev : [];
            return currentMethods.map(m => {
                if (m.code === code) {
                    return {
                        ...m,
                        config: { ...m.config, [key]: value }
                    };
                }
                return m;
            });
        });
    };

    if (isLoading) {
        return (
            <div className="flex items-center justify-center h-64">
                <Loader2 className="w-8 h-8 animate-spin text-primary-500" />
            </div>
        );
    }

    // Defensa adicional: asegurar que methods sea un array antes de usar .find
    const safeMethods = Array.isArray(methods) ? methods : [];
    const yape = safeMethods.find(m => m.code === 'YAPE');
    const plin = safeMethods.find(m => m.code === 'PLIN');
    const izipay = safeMethods.find(m => m.code === 'IZIPAY');
    const transfer = safeMethods.find(m => m.code === 'TRANSFER');

    const tabs = [
        {
            key: 'mobile',
            label: 'Billeteras Digitales',
            content: (
                <div className="space-y-8 pt-4">
                    {/* YAPE */}
                    <div className="p-6 bg-gray-50/50 dark:bg-navy-800/50 border border-gray-100 dark:border-navy-700 rounded-3xl space-y-6 group transition-all hover:bg-white dark:hover:bg-navy-800 hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-purple-500/10 text-purple-600 dark:text-purple-400 rounded-2xl shadow-inner">
                                    <Smartphone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black text-navy-700 dark:text-white uppercase tracking-tighter">Yape</h4>
                                    <p className="text-xs text-gray-500 font-medium">Configuración de número para recepción de pagos</p>
                                </div>
                            </div>
                            <Switch 
                                checked={yape?.is_active} 
                                onCheckedChange={(checked) => yape && handleUpdateMethod('YAPE', { is_active: checked })}
                                disabled={isSaving === 'YAPE'}
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Número de celular"
                                value={yape?.config?.phone || ''}
                                onChange={(e) => handleConfigChange('YAPE', 'phone', e.target.value)}
                                placeholder="999999999"
                                className="bg-white dark:bg-navy-900 border-none rounded-xl shadow-sm"
                            />
                            <Input
                                label="Nombre del titular"
                                value={yape?.config?.owner || ''}
                                onChange={(e) => handleConfigChange('YAPE', 'owner', e.target.value)}
                                placeholder="Nombre completo"
                                className="bg-white dark:bg-navy-900 border-none rounded-xl shadow-sm"
                            />
                        </div>
                        <div className="flex justify-end pt-2">
                            <Button 
                                onClick={() => yape && handleUpdateMethod('YAPE', { config: yape.config })}
                                isLoading={isSaving === 'YAPE'}
                                className="bg-navy-700 hover:bg-navy-800 text-white rounded-xl px-6 py-4 font-bold shadow-lg shadow-navy-700/20"
                                leftIcon={<Save className="w-4 h-4" />}
                            >
                                Guardar Cambios Yape
                            </Button>
                        </div>
                    </div>

                    {/* PLIN */}
                    <div className="p-6 bg-gray-50/50 dark:bg-navy-800/50 border border-gray-100 dark:border-navy-700 rounded-3xl space-y-6 group transition-all hover:bg-white dark:hover:bg-navy-800 hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-blue-500/10 text-blue-600 dark:text-blue-400 rounded-2xl shadow-inner">
                                    <Smartphone className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black text-navy-700 dark:text-white uppercase tracking-tighter">Plin</h4>
                                    <p className="text-xs text-gray-500 font-medium">Configuración de número para recepción de pagos</p>
                                </div>
                            </div>
                            <Switch 
                                checked={plin?.is_active} 
                                onCheckedChange={(checked) => plin && handleUpdateMethod('PLIN', { is_active: checked })}
                                disabled={isSaving === 'PLIN'}
                            />
                        </div>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <Input
                                label="Número de celular"
                                value={plin?.config?.phone || ''}
                                onChange={(e) => handleConfigChange('PLIN', 'phone', e.target.value)}
                                placeholder="999999999"
                                className="bg-white dark:bg-navy-900 border-none rounded-xl shadow-sm"
                            />
                            <Input
                                label="Nombre del titular"
                                value={plin?.config?.owner || ''}
                                onChange={(e) => handleConfigChange('PLIN', 'owner', e.target.value)}
                                placeholder="Nombre completo"
                                className="bg-white dark:bg-navy-900 border-none rounded-xl shadow-sm"
                            />
                        </div>
                        <div className="flex justify-end pt-2">
                            <Button 
                                onClick={() => plin && handleUpdateMethod('PLIN', { config: plin.config })}
                                isLoading={isSaving === 'PLIN'}
                                className="bg-navy-700 hover:bg-navy-800 text-white rounded-xl px-6 py-4 font-bold shadow-lg shadow-navy-700/20"
                                leftIcon={<Save className="w-4 h-4" />}
                            >
                                Guardar Cambios Plin
                            </Button>
                        </div>
                    </div>
                </div>
            )
        },
        {
            key: 'gateway',
            label: 'Pasarelas',
            content: (
                <div className="space-y-6 pt-4">
                    <div className="p-6 bg-gray-50/50 dark:bg-navy-800/50 border border-gray-100 dark:border-navy-700 rounded-3xl space-y-6 group transition-all hover:bg-white dark:hover:bg-navy-800 hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-primary-500/10 text-primary-500 rounded-2xl shadow-inner">
                                    <CreditCard className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black text-navy-700 dark:text-white uppercase tracking-tighter">Izipay</h4>
                                    <p className="text-xs text-gray-500 font-medium">Procesamiento de tarjetas de crédito y débito en línea</p>
                                </div>
                            </div>
                            <Switch 
                                checked={izipay?.is_active} 
                                onCheckedChange={(checked) => izipay && handleUpdateMethod('IZIPAY', { is_active: checked })}
                                disabled={isSaving === 'IZIPAY'}
                            />
                        </div>
                        <div className="p-6 bg-primary-50 dark:bg-primary-900/10 rounded-2xl border border-primary-100 dark:border-primary-800/30 text-sm text-primary-700 dark:text-primary-300 font-medium italic">
                            Por motivos de seguridad de alta criticidad, las credenciales de producción de Izipay se gestionan exclusivamente a través de variables de entorno del servidor.
                        </div>
                    </div>
                </div>
            )
        },
        {
            key: 'bank',
            label: 'Bancario',
            content: (
                <div className="space-y-6 pt-4">
                    <div className="p-6 bg-gray-50/50 dark:bg-navy-800/50 border border-gray-100 dark:border-navy-700 rounded-3xl space-y-6 group transition-all hover:bg-white dark:hover:bg-navy-800 hover:shadow-md">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 rounded-2xl shadow-inner">
                                    <Building2 className="w-6 h-6" />
                                </div>
                                <div>
                                    <h4 className="text-lg font-black text-navy-700 dark:text-white uppercase tracking-tighter">Transferencia Bancaria</h4>
                                    <p className="text-xs text-gray-500 font-medium">Configuración de cuentas para depósitos manuales</p>
                                </div>
                            </div>
                            <Switch 
                                checked={transfer?.is_active} 
                                onCheckedChange={(checked) => transfer && handleUpdateMethod('TRANSFER', { is_active: checked })}
                                disabled={isSaving === 'TRANSFER'}
                            />
                        </div>
                        <div className="space-y-4">
                            <div className="p-4 bg-blue-50 dark:bg-blue-900/10 text-blue-700 dark:text-blue-300 rounded-2xl border border-blue-100 dark:border-blue-800/30 text-sm font-medium">
                                Redacta las cuentas bancarias que aparecerán al cliente al seleccionar este método.
                            </div>
                            <Input
                                label="Cuentas bancarias e Instrucciones"
                                value={transfer?.config?.info || ''}
                                onChange={(e) => handleConfigChange('TRANSFER', 'info', e.target.value)}
                                placeholder="BCP Soles: 191-XXX..."
                                className="bg-white dark:bg-navy-900 border-none rounded-xl shadow-sm h-32 align-top"
                            />
                        </div>
                        <div className="flex justify-end pt-2">
                            <Button 
                                onClick={() => transfer && handleUpdateMethod('TRANSFER', { config: transfer.config })}
                                isLoading={isSaving === 'TRANSFER'}
                                className="bg-navy-700 hover:bg-navy-800 text-white rounded-xl px-6 py-4 font-bold shadow-lg shadow-navy-700/20"
                                leftIcon={<Save className="w-4 h-4" />}
                            >
                                Guardar Información Bancaria
                            </Button>
                        </div>
                    </div>
                </div>
            )
        }
    ];

    return (
        <div className="space-y-10 pb-20">
            {/* Header Section */}
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="space-y-1">
                    <div className="flex items-center gap-2 mb-2">
                        <div className="w-8 h-1 bg-primary-500 rounded-full"></div>
                        <span className="text-[10px] font-black text-primary-600 dark:text-primary-400 uppercase tracking-[0.3em]">Core Configuration</span>
                    </div>
                    <h1 className="text-5xl font-black text-navy-700 dark:text-white tracking-tighter uppercase leading-none">Configuración</h1>
                    <p className="text-gray-500 dark:text-navy-500 font-bold max-w-lg">Gestiona los parámetros globales del sistema, métodos de recaudación y pasarelas de pago.</p>
                </div>
            </div>

            <Card className="rounded-[32px] border-none shadow-xl overflow-hidden bg-white dark:bg-navy-900">
                <CardHeader className="p-8 pb-4">
                    <CardTitle className="text-2xl font-black text-navy-700 dark:text-white uppercase tracking-tighter">Métodos de Pago</CardTitle>
                    <CardDescription className="text-gray-500 font-medium">
                        Configura los números de recepción para billeteras digitales y credenciales de pasarelas
                    </CardDescription>
                </CardHeader>
                <CardContent className="p-8 pt-4">
                    <Tabs tabs={tabs} defaultActiveKey="mobile" />
                </CardContent>
            </Card>
        </div>
    );
}
