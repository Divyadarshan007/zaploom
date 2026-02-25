'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { teamAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormActionsBar } from '@/components/ui/form-actions-bar';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { ImageUpload } from '@/components/ui/image-upload';

export default function EditTeamMemberPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [form, setForm] = useState({
        name: '',
        designation: '',
        image: '',
        order: 0,
        socialLinks: {
            facebook: '#',
            twitter: '#',
            instagram: '#',
            linkedin: '#',
        },
        isActive: true,
    });

    useEffect(() => {
        if (!id) return;
        teamAPI.getById(id)
            .then(res => {
                const t = res.data?.teamMember;
                if (t) {
                    setForm({
                        name: t.name ?? '',
                        designation: t.designation ?? '',
                        image: t.image ?? '',
                        order: t.order ?? 0,
                        socialLinks: {
                            facebook: t.socialLinks?.facebook ?? '#',
                            twitter: t.socialLinks?.twitter ?? '#',
                            instagram: t.socialLinks?.instagram ?? '#',
                            linkedin: t.socialLinks?.linkedin ?? '#',
                        },
                        isActive: t.isActive !== false,
                    });
                }
            })
            .catch(() => toast.error('Failed to load team member'))
            .finally(() => setFetching(false));
    }, [id]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!form.name.trim()) {
            toast.error('Name is required');
            return;
        }
        if (!form.designation.trim()) {
            toast.error('Designation is required');
            return;
        }
        setLoading(true);
        try {
            await teamAPI.update(id, {
                ...form,
                order: Number(form.order) || 0,
            });
            toast.success('Team member updated');
            router.push('/admin/team');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Failed to update team member');
        } finally {
            setLoading(false);
        }
    };

    const updateSocial = (key: string, value: string) => {
        setForm(f => ({
            ...f,
            socialLinks: { ...f.socialLinks, [key]: value }
        }));
    };

    if (fetching) {
        return (
            <div className="w-full">
                <Skeleton className='h-8 w-48 mb-4' />
                <Skeleton className='h-64 w-full' />
            </div>
        );
    }

    return (
        <div className="w-full">
            <h2 className='text-2xl font-bold tracking-tight'>Edit Team Member</h2>
            <p className='text-muted-foreground mb-6'>Update expert details.</p>
            <Card className='w-full'>
                <CardHeader>
                    <CardTitle>Member Details</CardTitle>
                </CardHeader>
                <CardContent>
                    <form onSubmit={handleSubmit} className='pb-24'>
                        <FieldGroup>
                            <Field>
                                <FieldLabel>Name *</FieldLabel>
                                <Input
                                    value={form.name}
                                    onChange={(e) => setForm(f => ({ ...f, name: e.target.value }))}
                                    required
                                    placeholder='Full Name'
                                />
                            </Field>
                            <Field>
                                <FieldLabel>Designation *</FieldLabel>
                                <Input
                                    value={form.designation}
                                    onChange={(e) => setForm(f => ({ ...f, designation: e.target.value }))}
                                    required
                                    placeholder='Job Title / Role'
                                />
                            </Field>
                            <Field>
                                <FieldLabel>Image</FieldLabel>
                                <ImageUpload
                                    value={form.image}
                                    onChange={(val: string) => setForm(f => ({ ...f, image: val }))}
                                    placeholder="Upload image"
                                />
                            </Field>
                            <Field>
                                <FieldLabel>Order (Lower shows first)</FieldLabel>
                                <Input
                                    type='number'
                                    value={form.order}
                                    onChange={(e) => setForm(f => ({ ...f, order: parseInt(e.target.value) }))}
                                />
                            </Field>

                            <div className="pt-4 border-t mt-4">
                                <h3 className="text-sm font-medium mb-3">Social Links (Optional)</h3>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field>
                                        <FieldLabel>Facebook</FieldLabel>
                                        <Input value={form.socialLinks.facebook} onChange={(e) => updateSocial('facebook', e.target.value)} />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Twitter</FieldLabel>
                                        <Input value={form.socialLinks.twitter} onChange={(e) => updateSocial('twitter', e.target.value)} />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Instagram</FieldLabel>
                                        <Input value={form.socialLinks.instagram} onChange={(e) => updateSocial('instagram', e.target.value)} />
                                    </Field>
                                    <Field>
                                        <FieldLabel>LinkedIn</FieldLabel>
                                        <Input value={form.socialLinks.linkedin} onChange={(e) => updateSocial('linkedin', e.target.value)} />
                                    </Field>
                                </div>
                            </div>

                            <Field>
                                <label className='flex items-center gap-2'>
                                    <input
                                        type='checkbox'
                                        checked={form.isActive}
                                        onChange={(e) => setForm(f => ({ ...f, isActive: e.target.checked }))}
                                    />
                                    <span className='text-sm'>Active / Visible on site</span>
                                </label>
                            </Field>

                            <FormActionsBar>
                                <Button type='button' variant='outline' onClick={() => router.push('/admin/team')}>
                                    Cancel
                                </Button>
                                <Button type='submit' disabled={loading}>
                                    {loading ? 'Saving...' : 'Update Member'}
                                </Button>
                            </FormActionsBar>
                        </FieldGroup>
                    </form>
                </CardContent>
            </Card>
        </div>
    );
}
