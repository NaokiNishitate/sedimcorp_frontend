'use client';

import React from 'react';
import { usePayments } from '@/hooks/usePayments';
import { PaymentHistory } from '@/components/payments/PaymentHistory';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/Card';
import { ArrowLeft } from 'lucide-react';
import { Button } from '@/components/ui/Button';
import { useRouter } from 'next/navigation';

export default function PaymentHistoryPage() {
    const router = useRouter();
    const { payments, isLoading } = usePayments({ autoFetch: true });

    return (
        <div className="space-y-4">
            <Button
                variant="ghost"
                onClick={() => router.back()}
                leftIcon={<ArrowLeft className="w-4 h-4" />}
            >
                Volver
            </Button>

            <Card>
                <CardHeader>
                    <CardTitle>Historial Completo de Pagos</CardTitle>
                </CardHeader>
                <CardContent>
                    <PaymentHistory
                        payments={payments}
                        isLoading={isLoading}
                    />
                </CardContent>
            </Card>
        </div>
    );
}
