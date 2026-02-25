'use client';

import { useState, useEffect } from 'react';
import { settingsAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { Plus, Trash2, Globe, Building2 } from 'lucide-react';

export default function SettingsPage() {
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    const [form, setForm] = useState({
        phone: '',
        email: '',
        address: '',
        officeHours: '',
        mapEmbedUrl: '',
        socialLinks: {
            facebook: '#',
            twitter: '#',
            instagram: '#',
            linkedin: '#',
            youtube: '#',
        },
        offices: [] as any[],
    });

    useEffect(() => {
        settingsAPI.get()
            .then((res) => {
                const data = res.data;
                if (data) {
                    setForm({
                        phone: data.phone ?? '',
                        email: data.email ?? '',
                        address: data.address ?? '',
                        officeHours: data.officeHours ?? '',
                        mapEmbedUrl: data.mapEmbedUrl ?? '',
                        socialLinks: {
                            facebook: data.socialLinks?.facebook ?? '#',
                            twitter: data.socialLinks?.twitter ?? '#',
                            instagram: data.socialLinks?.instagram ?? '#',
                            linkedin: data.socialLinks?.linkedin ?? '#',
                            youtube: data.socialLinks?.youtube ?? '#',
                        },
                        offices: data.offices ?? [],
                    });
                }
            })
            .catch(() => toast.error('Failed to load Settings'))
            .finally(() => setFetching(false));
    }, []);

    const addOffice = () => {
        setForm(f => ({ ...f, offices: [...f.offices, { city: '', phone: '', address: '', email: '' }] }));
    };

    const removeOffice = (index: number) => {
        setForm(f => ({ ...f, offices: f.offices.filter((_, i) => i !== index) }));
    };

    const updateOffice = (index: number, field: string, value: string) => {
        const updatedOffices = [...form.offices];
        updatedOffices[index] = { ...updatedOffices[index], [field]: value };
        setForm(f => ({ ...f, offices: updatedOffices }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await settingsAPI.update(form);
            toast.success('Settings updated');
            setForm({
                phone: '',
                email: '',
                address: '',
                officeHours: '',
                mapEmbedUrl: '',
                socialLinks: {
                    facebook: '',
                    twitter: '',
                    instagram: '',
                    linkedin: '',
                    youtube: '',
                },
                offices: [],
            });
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="space-y-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-96 w-full" /></div>;

    return (
        <div className="pb-10">
            <h2 className="text-2xl font-bold tracking-tight">Global Site Settings</h2>
            <p className="text-muted-foreground mb-6">Manage contact information, social links, and physical offices.</p>

            <form onSubmit={handleSubmit} className="space-y-8">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader><CardTitle>Primary Contact</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <Field>
                                <FieldLabel>Main Phone</FieldLabel>
                                <Input value={form.phone} onChange={(e) => setForm(f => ({ ...f, phone: e.target.value }))} placeholder="+1 123 456 7890" />
                            </Field>
                            <Field>
                                <FieldLabel>Main Email</FieldLabel>
                                <Input value={form.email} onChange={(e) => setForm(f => ({ ...f, email: e.target.value }))} placeholder="hello@example.com" />
                            </Field>
                            <Field>
                                <FieldLabel>Office Hours</FieldLabel>
                                <Input value={form.officeHours} onChange={(e) => setForm(f => ({ ...f, officeHours: e.target.value }))} placeholder="Mon - Fri: 9:00 - 18:00" />
                            </Field>
                            <Field>
                                <FieldLabel>Address</FieldLabel>
                                <Textarea value={form.address} onChange={(e) => setForm(f => ({ ...f, address: e.target.value }))} placeholder="Corporate address..." rows={3} />
                            </Field>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle className="flex items-center gap-2"><Globe className="h-5 w-5" /> Social Links</CardTitle></CardHeader>
                        <CardContent className="space-y-4">
                            <div className="grid grid-cols-1 gap-3">
                                <Field>
                                    <FieldLabel>Facebook</FieldLabel>
                                    <Input value={form.socialLinks.facebook} onChange={(e) => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, facebook: e.target.value } }))} />
                                </Field>
                                <Field>
                                    <FieldLabel>Twitter / X</FieldLabel>
                                    <Input value={form.socialLinks.twitter} onChange={(e) => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, twitter: e.target.value } }))} />
                                </Field>
                                <Field>
                                    <FieldLabel>Instagram</FieldLabel>
                                    <Input value={form.socialLinks.instagram} onChange={(e) => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, instagram: e.target.value } }))} />
                                </Field>
                                <Field>
                                    <FieldLabel>LinkedIn</FieldLabel>
                                    <Input value={form.socialLinks.linkedin} onChange={(e) => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, linkedin: e.target.value } }))} />
                                </Field>
                                <Field>
                                    <FieldLabel>YouTube</FieldLabel>
                                    <Input value={form.socialLinks.youtube} onChange={(e) => setForm(f => ({ ...f, socialLinks: { ...f.socialLinks, youtube: e.target.value } }))} />
                                </Field>
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <Card>
                    <CardHeader><CardTitle>Map Integration</CardTitle></CardHeader>
                    <CardContent>
                        <Field>
                            <FieldLabel>Google Maps Embed URL</FieldLabel>
                            <Input value={form.mapEmbedUrl} onChange={(e) => setForm(f => ({ ...f, mapEmbedUrl: e.target.value }))} placeholder="https://www.google.com/maps/embed?pb=..." />
                            <p className="text-xs text-muted-foreground mt-1">Paste the 'src' value from the Google Maps iframe embed code.</p>
                        </Field>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle className="flex items-center gap-2"><Building2 className="h-5 w-5" /> Additional Offices</CardTitle>
                        <Button type="button" onClick={addOffice} variant="outline" size="sm"><Plus className="h-4 w-4 mr-2" /> Add Office</Button>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {form.offices.map((office, i) => (
                            <div key={i} className="p-4 border rounded-lg relative space-y-4 bg-muted/20">
                                <Button type="button" onClick={() => removeOffice(i)} variant="ghost" className="h-8 w-8 p-0 absolute top-2 right-2 text-destructive"><Trash2 className="h-4 w-4" /></Button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field>
                                        <FieldLabel>City / Branch Name</FieldLabel>
                                        <Input value={office.city} onChange={(e) => updateOffice(i, 'city', e.target.value)} placeholder="e.g. London Office" />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Phone</FieldLabel>
                                        <Input value={office.phone} onChange={(e) => updateOffice(i, 'phone', e.target.value)} placeholder="+44 ..." />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Email</FieldLabel>
                                        <Input value={office.email} onChange={(e) => updateOffice(i, 'email', e.target.value)} placeholder="office@example.com" />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Address</FieldLabel>
                                        <Input value={office.address} onChange={(e) => updateOffice(i, 'address', e.target.value)} placeholder="Full address" />
                                    </Field>
                                </div>
                            </div>
                        ))}
                        {form.offices.length === 0 && <p className="text-center text-sm text-muted-foreground py-4">No additional offices added.</p>}
                    </CardContent>
                </Card>

                <div className="flex gap-4 sticky bottom-4 z-10 bg-background/80 backdrop-blur-sm p-4 border rounded-lg shadow-lg">
                    <Button type="submit" disabled={loading} className="w-32">{loading ? 'Saving...' : 'Save Settings'}</Button>
                </div>
            </form>
        </div>
    );
}
