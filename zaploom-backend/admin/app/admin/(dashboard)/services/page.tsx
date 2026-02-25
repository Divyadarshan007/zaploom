'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { serviceAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { AdminTablePagination } from '@/components/admin-table-pagination';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function ServicesPage() {
    const router = useRouter();
    const [services, setServices] = useState<any[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [serviceToDelete, setServiceToDelete] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);

    const fetchServices = useCallback(async () => {
        try {
            setIsLoading(true);
            const response = await serviceAPI.getAll({ page, limit: pageSize });
            const payload = response?.data ?? response;
            const servicesData = payload?.services ?? payload ?? [];
            setServices(Array.isArray(servicesData) ? servicesData : []);
            setTotalPages(Math.max(1, payload?.totalPages ?? 1));
            setTotalItems(payload?.totalItems ?? 0);
        } catch (error) {
            console.error('Failed to fetch services:', error);
            toast.error('Failed to fetch services');
        } finally {
            setIsLoading(false);
        }
    }, [page, pageSize]);

    useEffect(() => {
        fetchServices();
    }, [fetchServices]);

    const handleDelete = async () => {
        if (!serviceToDelete) return;

        try {
            await serviceAPI.delete(serviceToDelete);
            toast.success('Service deleted successfully');
            setDeleteDialogOpen(false);
            setServiceToDelete(null);
            fetchServices();
        } catch (error: any) {
            console.error('Failed to delete service:', error);
            toast.error(error.response?.data?.message || 'Failed to delete service');
        }
    };

    if (isLoading) {
        return (
            <div className='flex flex-col gap-4'>
                <div className='flex items-center justify-between'>
                    <div>
                        <Skeleton className='h-8 w-32 mb-2' />
                        <Skeleton className='h-4 w-64' />
                    </div>
                    <Skeleton className='h-10 w-32' />
                </div>
                <div className='space-y-2'>
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Skeleton key={i} className='h-16 w-full' />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div className='flex flex-col gap-4'>
            <div className='flex items-center justify-between'>
                <div>
                    <h2 className='text-2xl font-bold tracking-tight'>Services</h2>
                    <p className='text-muted-foreground'>Manage your services</p>
                </div>
                <Button onClick={() => router.push('/admin/services/new')}>
                    <Plus className='mr-2 h-4 w-4' />
                    New Service
                </Button>
            </div>

            <div className='rounded-md border'>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Price Range</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className='text-right'>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {services.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className='text-center text-muted-foreground'>
                                    No services found. Create your first service.
                                </TableCell>
                            </TableRow>
                        ) : (
                            services.map((service) => (
                                <TableRow key={service._id}>
                                    <TableCell className='font-medium'>{service.title}</TableCell>
                                    <TableCell>
                                        <Badge variant='outline'>{service.category || 'other'}</Badge>
                                    </TableCell>
                                    <TableCell>
                                        <Badge variant={service.status === 'published' ? 'default' : 'secondary'}>{service.status}</Badge>
                                        {service.featured && (
                                            <Badge variant='outline' className='ml-2'>
                                                Featured
                                            </Badge>
                                        )}
                                        {service.trending && (
                                            <Badge variant='outline' className='ml-2'>
                                                Trending
                                            </Badge>
                                        )}
                                        {service.popular && (
                                            <Badge variant='outline' className='ml-2'>
                                                Popular
                                            </Badge>
                                        )}
                                    </TableCell>
                                    <TableCell>
                                        {service.priceRange?.min && service.priceRange?.max
                                            ? `${service.priceRange.currency || 'INR'} ${service.priceRange.min} - ${service.priceRange.max}`
                                            : '-'}
                                    </TableCell>
                                    <TableCell>{service.createdAt ? format(new Date(service.createdAt), 'MMM dd, yyyy') : '-'}</TableCell>
                                    <TableCell className='text-right'>
                                        <div className='flex justify-end gap-2'>
                                            <Button variant='ghost' size='sm' onClick={() => router.push(`/admin/services/${service._id}`)}>
                                                <Pencil className='h-4 w-4' />
                                            </Button>
                                            <Button
                                                variant='ghost'
                                                size='sm'
                                                onClick={() => {
                                                    setServiceToDelete(service._id);
                                                    setDeleteDialogOpen(true);
                                                }}>
                                                <Trash2 className='h-4 w-4 text-destructive' />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
            <AdminTablePagination
                currentPage={page}
                totalPages={totalPages}
                totalItems={totalItems}
                pageSize={pageSize}
                onPageChange={setPage}
                onPageSizeChange={(size) => {
                    setPageSize(size);
                    setPage(1);
                }}
            />
            <Dialog open={deleteDialogOpen} onOpenChange={setDeleteDialogOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Service</DialogTitle>
                        <DialogDescription>Are you sure you want to delete this service? This action cannot be undone.</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant='outline' onClick={() => setDeleteDialogOpen(false)}>
                            Cancel
                        </Button>
                        <Button variant='destructive' onClick={handleDelete}>
                            Delete
                        </Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
