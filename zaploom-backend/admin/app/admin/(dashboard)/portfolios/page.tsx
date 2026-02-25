'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { portfolioAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
} from '@/components/ui/dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Plus, Pencil, Trash2, ExternalLink } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function PortfoliosPage() {
    const router = useRouter();
    const [portfolios, setPortfolios] = useState<Array<{
        _id: string;
        title: string;
        category: string;
        status: string;
        order: number;
        createdAt?: string
    }>>([]);
    const [loading, setLoading] = useState(true);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [toDelete, setToDelete] = useState<string | null>(null);

    const fetchPortfolios = async () => {
        try {
            setLoading(true);
            const res = await portfolioAPI.getAll();
            const data = res.data?.portfolios ?? res.data ?? [];
            setPortfolios(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error(e);
            toast.error('Failed to fetch portfolios');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchPortfolios();
    }, []);

    const handleDelete = async () => {
        if (!toDelete) return;
        try {
            await portfolioAPI.delete(toDelete);
            toast.success('Portfolio deleted');
            setDeleteOpen(false);
            setToDelete(null);
            fetchPortfolios();
        } catch (err: any) {
            const msg = err.response?.data?.message || 'Delete failed';
            toast.error(String(msg));
        }
    };

    if (loading) {
        return (
            <div>
                <div className="flex items-center justify-between mb-4">
                    <Skeleton className="h-8 w-32" />
                    <Skeleton className="h-10 w-28" />
                </div>
                <div className="space-y-2">
                    {[1, 2, 3, 4, 5].map((i) => (
                        <Skeleton key={i} className="h-12 w-full" />
                    ))}
                </div>
            </div>
        );
    }

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Portfolios</h2>
                    <p className="text-muted-foreground">Manage portfolio projects</p>
                </div>
                <Button onClick={() => router.push('/admin/portfolios/new')}>
                    <Plus className="mr-2 h-4 w-4" />
                    New Portfolio
                </Button>
            </div>
            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Title</TableHead>
                            <TableHead>Category</TableHead>
                            <TableHead>Order</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead>Created</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {portfolios.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                                    No portfolios found. Create your first project.
                                </TableCell>
                            </TableRow>
                        ) : (
                            portfolios.map((p) => (
                                <TableRow key={p._id}>
                                    <TableCell className="font-medium">{p.title}</TableCell>
                                    <TableCell>{p.category || '-'}</TableCell>
                                    <TableCell>{p.order}</TableCell>
                                    <TableCell>
                                        <Badge variant={p.status === 'published' ? 'default' : 'secondary'}>
                                            {p.status}
                                        </Badge>
                                    </TableCell>
                                    <TableCell>
                                        {p.createdAt ? format(new Date(p.createdAt), 'MMM dd, yyyy') : '-'}
                                    </TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="sm" onClick={() => router.push(`/admin/portfolios/${p._id}`)}>
                                                <Pencil className="h-4 w-4" />
                                            </Button>
                                            <Button
                                                variant="ghost"
                                                size="sm"
                                                onClick={() => {
                                                    setToDelete(p._id);
                                                    setDeleteOpen(true);
                                                }}
                                            >
                                                <Trash2 className="h-4 w-4 text-destructive" />
                                            </Button>
                                        </div>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </div>
            <Dialog open={deleteOpen} onOpenChange={setDeleteOpen}>
                <DialogContent>
                    <DialogHeader>
                        <DialogTitle>Delete Portfolio</DialogTitle>
                        <DialogDescription>
                            Are you sure? This action cannot be undone.
                        </DialogDescription>
                    </DialogHeader>
                    <DialogFooter>
                        <Button variant="outline" onClick={() => setDeleteOpen(false)}>Cancel</Button>
                        <Button variant="destructive" onClick={handleDelete}>Delete</Button>
                    </DialogFooter>
                </DialogContent>
            </Dialog>
        </div>
    );
}
