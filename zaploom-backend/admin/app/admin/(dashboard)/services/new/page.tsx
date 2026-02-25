'use client';

import { useRouter } from 'next/navigation';
import { serviceAPI } from '@/lib/api-client';
import { ServiceForm } from '@/components/services/ServiceForm';
import { useState } from 'react';
import { toast } from 'sonner';

export default function NewServicePage() {
    const router = useRouter();
    const [isLoading, setIsLoading] = useState(false);

    const handleSubmit = async (data: any) => {
        try {
            setIsLoading(true);
            await serviceAPI.create(data);
            toast.success('Service created successfully');
            // router.push('/admin/services');
        } catch (error: any) {
            console.error('Failed to create service:', error);
            toast.error(error.response?.data?.message || 'Failed to create service');
            throw error;
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className='flex flex-col gap-4'>
            <div>
                <h2 className='text-2xl font-bold tracking-tight'>Create New Service</h2>
                <p className='text-muted-foreground'>Create a new service</p>
            </div>
            <ServiceForm onSubmit={handleSubmit} isLoading={isLoading} />
        </div>
    );
}
