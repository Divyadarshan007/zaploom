'use client';

import { useRouter, useParams } from 'next/navigation';
import { useEffect, useState } from 'react';
import { serviceAPI } from '@/lib/api-client';
import { ServiceForm } from '@/components/services/ServiceForm';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

export default function EditServicePage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [service, setService] = useState<any>(null);
    const [isLoading, setIsLoading] = useState(true);
    const [isSaving, setIsSaving] = useState(false);

    useEffect(() => {
        if (!id) return;
        fetchService();
    }, [id]);

    const fetchService = async () => {
        try {
            setIsLoading(true);
            const response = await serviceAPI.getById(id);
            setService(response.data?.service || response.data);
        } catch (error) {
            console.error('Failed to fetch service:', error);
            toast.error('Failed to fetch service');
            router.push('/admin/services');
        } finally {
            setIsLoading(false);
        }
    };

    const handleSubmit = async (data: any) => {
        try {
            setIsSaving(true);
            await serviceAPI.update(id, data);
            toast.success('Service updated successfully');
            // router.push('/admin/services');
        } catch (error: any) {
            console.error('Failed to update service:', error);
            toast.error(error.response?.data?.message || 'Failed to update service');
            throw error;
        } finally {
            setIsSaving(false);
        }
    };

    if (isLoading) {
        return (
            <div className='flex flex-col gap-4'>
                <div>
                    <Skeleton className='h-8 w-48 mb-2' />
                    <Skeleton className='h-4 w-64' />
                </div>
                <Skeleton className='h-96 w-full' />
            </div>
        );
    }

    if (!service) {
        return null;
    }

    return (
        <div className='flex flex-col gap-4'>
            <div>
                <h2 className='text-2xl font-bold tracking-tight'>Edit Service</h2>
                <p className='text-muted-foreground'>Update your service</p>
            </div>
            <ServiceForm initialData={service} onSubmit={handleSubmit} isLoading={isSaving} />
        </div>
    );
}
