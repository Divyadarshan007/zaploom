'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { contactAPI } from '@/lib/api-client';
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
import { Trash2, Eye, Mail, MailOpen } from 'lucide-react';
import { format } from 'date-fns';
import { toast } from 'sonner';

export default function ContactsPage() {
    const router = useRouter();
    const [contacts, setContacts] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);
    const [deleteOpen, setDeleteOpen] = useState(false);
    const [toDelete, setToDelete] = useState<string | null>(null);

    const fetchContacts = async () => {
        try {
            setLoading(true);
            const res = await contactAPI.getAll();
            const data = res.data?.contacts ?? res.data ?? [];
            setContacts(Array.isArray(data) ? data : []);
        } catch (e) {
            console.error(e);
            toast.error('Failed to fetch contact submissions');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchContacts();
    }, []);

    const handleDelete = async () => {
        if (!toDelete) return;
        try {
            await contactAPI.delete(toDelete);
            toast.success('Submission deleted');
            setDeleteOpen(false);
            setToDelete(null);
            fetchContacts();
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Delete failed');
        }
    };

    if (loading) return <div className="space-y-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-64 w-full" /></div>;

    return (
        <div>
            <div className="flex items-center justify-between mb-4">
                <div>
                    <h2 className="text-2xl font-bold tracking-tight">Contact Submissions</h2>
                    <p className="text-muted-foreground">Manage messages from the contact form</p>
                </div>
            </div>

            <div className="rounded-md border">
                <Table>
                    <TableHeader>
                        <TableRow>
                            <TableHead>Status</TableHead>
                            <TableHead>Source</TableHead>
                            <TableHead>Email</TableHead>
                            <TableHead>Organization</TableHead>
                            <TableHead>Date</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                        </TableRow>
                    </TableHeader>
                    <TableBody>
                        {contacts.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={6} className="text-center text-muted-foreground py-8">No submissions yet.</TableCell>
                            </TableRow>
                        ) : (
                            contacts.map((c) => (
                                <TableRow key={c._id} className={!c.isRead ? 'bg-muted/30 font-semibold' : ''}>
                                    <TableCell>
                                        {!c.isRead ? (
                                            <Badge variant="destructive" className="gap-1"><Mail className="h-3 w-3" /> New</Badge>
                                        ) : (
                                            <Badge variant="secondary" className="gap-1 text-muted-foreground"><MailOpen className="h-3 w-3" /> Read</Badge>
                                        )}
                                    </TableCell>
                                    <TableCell>{c.name}</TableCell>
                                    <TableCell>{c.email}</TableCell>
                                    <TableCell>{c.organization || '-'}</TableCell>
                                    <TableCell>{c.createdAt ? format(new Date(c.createdAt), 'MMM dd, HH:mm') : '-'}</TableCell>
                                    <TableCell className="text-right">
                                        <div className="flex justify-end gap-2">
                                            <Button variant="ghost" size="sm" onClick={() => router.push(`/admin/contacts/${c._id}`)}>
                                                <Eye className="h-4 w-4" />
                                            </Button>
                                            <Button variant="ghost" size="sm" onClick={() => { setToDelete(c._id); setDeleteOpen(true); }}>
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
                        <DialogTitle>Delete Submission</DialogTitle>
                        <DialogDescription>Are you sure? This action cannot be undone.</DialogDescription>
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
