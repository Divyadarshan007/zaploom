'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { contactAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { ArrowLeft, Trash2, MailOpen, Mail } from 'lucide-react';
import { format } from 'date-fns';

export default function ContactDetailPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [fetching, setFetching] = useState(true);
    const [submission, setSubmission] = useState<any>(null);

    useEffect(() => {
        if (!id) return;
        contactAPI.getById(id)
            .then((res) => {
                setSubmission(res.data?.contact ?? res.data);
                // Automatically mark as read if it isn't
                if (res.data?.contact?.isRead === false) {
                    contactAPI.markRead(id).catch(console.error);
                }
            })
            .catch(() => toast.error('Failed to load submission'))
            .finally(() => setFetching(false));
    }, [id]);

    if (fetching) return <div className="space-y-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-96 w-full" /></div>;
    if (!submission) return <div className="text-center py-10"><p>Submission not found.</p><Button onClick={() => router.push('/admin/contacts')} variant="ghost">Back to list</Button></div>;

    return (
        <div className="max-w-3xl space-y-6">
            <div className="flex items-center justify-between">
                <Button variant="ghost" onClick={() => router.push('/admin/contacts')} className="-ml-2">
                    <ArrowLeft className="h-4 w-4 mr-2" /> Back to submissions
                </Button>
                <div className="flex gap-2">
                    {!submission.isRead && (
                        <Badge variant="destructive" className="gap-1 px-3"><Mail className="h-3.5 w-3.5" /> New</Badge>
                    )}
                    {submission.isRead && (
                        <Badge variant="secondary" className="gap-1 px-3 text-muted-foreground"><MailOpen className="h-3.5 w-3.5" /> Read</Badge>
                    )}
                </div>
            </div>

            <Card>
                <CardHeader>
                    <div className="flex justify-between items-start">
                        <div>
                            <CardTitle className="text-xl">{submission.name}</CardTitle>
                            <CardDescription>{submission.email}</CardDescription>
                        </div>
                        <p className="text-sm text-muted-foreground">
                            {submission.createdAt ? format(new Date(submission.createdAt), 'EEEE, MMMM dd, yyyy @ HH:mm') : '-'}
                        </p>
                    </div>
                </CardHeader>
                <CardContent className="space-y-6">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Phone</p>
                            <p>{submission.phone || 'N/A'}</p>
                        </div>
                        <div>
                            <p className="text-sm font-medium text-muted-foreground">Organization</p>
                            <p>{submission.organization || 'N/A'}</p>
                        </div>
                    </div>

                    <div className="pt-4 border-t">
                        <p className="text-sm font-medium text-muted-foreground mb-2">Message</p>
                        <div className="bg-muted/50 p-4 rounded-lg whitespace-pre-wrap leading-relaxed">
                            {submission.message}
                        </div>
                    </div>

                    <div className="pt-6 flex justify-end">
                        <Button
                            variant="destructive"
                            onClick={async () => {
                                if (confirm('Are you sure you want to delete this submission?')) {
                                    await contactAPI.delete(id);
                                    toast.success('Deleted');
                                    router.push('/admin/contacts');
                                }
                            }}
                            size="sm"
                        >
                            <Trash2 className="h-4 w-4 mr-2" /> Delete Submission
                        </Button>
                    </div>
                </CardContent>
            </Card>

            <div className="text-center text-sm text-muted-foreground pt-4">
                Submission ID: <code className="bg-muted px-1 rounded">{submission._id}</code>
            </div>
        </div>
    );
}
