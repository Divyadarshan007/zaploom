'use client';

import { useCallback, useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { teamAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { AdminTablePagination } from '@/components/admin-table-pagination';
import { Plus, Pencil, Trash2 } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function TeamPage() {
    const router = useRouter();
    const [items, setItems] = useState<
        Array<{
            _id: string;
            name: string;
            designation: string;
            image?: string;
            createdAt?: string;
        }>
    >([]);
    const [loading, setLoading] = useState(true);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [toDelete, setToDelete] = useState<string | null>(null);
    const [page, setPage] = useState(1);
    const [pageSize, setPageSize] = useState(10);
    const [totalPages, setTotalPages] = useState(1);
    const [totalItems, setTotalItems] = useState(0);

    const fetchData = useCallback(async () => {
        try {
            setLoading(true);
            const res = await teamAPI.getAll({ page, limit: pageSize });
            const payload = res?.data ?? res;
            const data = payload?.teamMembers ?? payload ?? [];
            setItems(Array.isArray(data) ? data : []);
            setTotalPages(Math.max(1, payload?.totalPages ?? 1));
            setTotalItems(payload?.totalItems ?? 0);
        } catch (e) {
            console.error(e);
        } finally {
            setLoading(false);
        }
    }, [page, pageSize]);

    useEffect(() => {
        fetchData();
    }, [fetchData]);

    const handleDelete = async () => {
        if (!toDelete) return;
        try {
            await teamAPI.delete(toDelete);
            toast.success('Team member deleted');
            setDeleteOpen(false);
            setToDelete(null);
            fetchData();
        } catch (err: unknown) {
            const msg =
                err && typeof err === 'object' && 'response' in err
                    ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
                    : 'Delete failed';
            toast.error(String(msg));
        }
    };

    if (loading) {
        return (
            <div>
                <div className='flex items-center justify-between mb-4'>
                    <Skeleton className='h-8 w-32' />
                    <Skeleton className='h-10 w-28' />
                </div>
                <div className='space-y-2'>
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Skeleton key={i} className='h-12 w-full' />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className='flex items-center justify-between mb-4'>
                <div>
                    <h2 className='text-2xl font-bold tracking-tight'>Team Members</h2>
                    <p className='text-muted-foreground'>Manage the "Team of Experts" section for the About page.</p>
                </div>
                <Button onClick={() => router.push('/admin/team/new')}>
                    <Plus className='mr-2 h-4 w-4' />
                    Add Member
                </Button>
            </div>
            <div className='rounded-md border'>
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Designation</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className='text-right'>Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {items.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={4} className='text-center text-muted-foreground py-8'>
                                    No team members. Add one.
                                </TableCell>
                            </TableRow>
                        ) : (
                            items.map((t) => (
                                <TableRow key={t._id}>
                                    <TableCell className='font-medium'>{t.name}</TableCell>
                                    <TableCell>{t.designation ?? '—'}</TableCell>
                                    <TableCell>{t.createdAt ? format(new Date(t.createdAt), 'MMM dd, yyyy') : '—'}</TableCell>
                                    <TableCell className='text-right'>
                                        <div className='flex justify-end gap-2'>
                                            <Button variant='ghost' size='sm' onClick={() => router.push(`/admin/team/${t._id}`)}>
                                                <Pencil className='h-4 w-4' />
                                            </Button>
                                            <Button
                                                variant='ghost'
                                                size='sm'
                                                onClick={() => {
                                                    setToDelete(t._id);
                                                    setDeleteOpen(true);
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
            <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Team Member</DialogTitle>
                        <DialogDescription>Are you sure? This cannot be undone.</DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant='outline' onClick={() => setDeleteOpen(false)}>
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
