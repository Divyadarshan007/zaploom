'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldLabel } from '@/components/ui/field';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { uploadAPI, getImageUrl, aboutAPI } from '@/lib/api-client';
import { ImageUpload } from '@/components/ui/image-upload';

export default function HomePageEditor() {
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [form, setForm] = useState({
        heroTitle: '',
        heroDescription: '',
        heroImage: '',
        heroButtonText: '',
        heroButtonLink: '',
        missionTitle: '',
        missionDescription: '',
        missionImage: '',
    });

    useEffect(() => {
        aboutAPI.get()
            .then((res) => {
                const data = res.data?.about || res.data || {};
                if (data) {
                    setForm({
                        heroTitle: data.heroTitle ?? '',
                        heroDescription: data.heroDescription ?? '',
                        heroImage: data.heroImage ?? '',
                        heroButtonText: data.heroButtonText ?? '',
                        heroButtonLink: data.heroButtonLink ?? '',
                        missionTitle: data.missionTitle ?? '',
                        missionDescription: data.missionDescription ?? '',
                        missionImage: data.missionImage ?? '',
                    });
                }
            })
            .catch(() => toast.error('Failed to load Home page data'))
            .finally(() => setFetching(false));
    }, []);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            // We only update the specific fields we care about for the home page
            // The backend update controller usually handles partial updates or merges
            await aboutAPI.update(form);
            // Re-fetch saved data so form stays populated with DB values
            const res = await aboutAPI.get();
            const data = res.data?.about || res.data || {};
            setForm({
                heroTitle: data.heroTitle ?? '',
                heroDescription: data.heroDescription ?? '',
                heroImage: data.heroImage ?? '',
                heroButtonText: data.heroButtonText ?? '',
                heroButtonLink: data.heroButtonLink ?? '',
                missionTitle: data.missionTitle ?? '',
                missionDescription: data.missionDescription ?? '',
                missionImage: data.missionImage ?? '',
            });
            toast.success('Home page updated');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="space-y-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-96 w-full" /></div>;

    return (
        <div className="pb-10">
            <h2 className="text-2xl font-bold tracking-tight">Home Page Content</h2>
            <p className="text-muted-foreground mb-6">Manage the content for the Home page hero and mission sections.</p>

            <form onSubmit={handleSubmit} className="space-y-8">
                <Card>
                    <CardHeader><CardTitle>Hero Section</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <Field>
                            <FieldLabel>Hero Title</FieldLabel>
                            <Input
                                value={form.heroTitle}
                                onChange={(e) => setForm(f => ({ ...f, heroTitle: e.target.value }))}
                                placeholder="e.g. Uza makes your biz greater"
                            />
                        </Field>
                        <Field>
                            <FieldLabel>Hero Description</FieldLabel>
                            <Textarea
                                value={form.heroDescription}
                                onChange={(e) => setForm(f => ({ ...f, heroDescription: e.target.value }))}
                                placeholder="e.g. We love to create 'cool' things on Digital Platforms"
                                rows={3}
                            />
                        </Field>
                        <Field>
                            <FieldLabel>Hero Image</FieldLabel>
                            <ImageUpload
                                value={form.heroImage}
                                onChange={(val: string) => setForm(f => ({ ...f, heroImage: val }))}
                                placeholder="Hero image URL or upload"
                            />
                        </Field>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Field>
                                <FieldLabel>Button Text</FieldLabel>
                                <Input
                                    value={form.heroButtonText}
                                    onChange={(e) => setForm(f => ({ ...f, heroButtonText: e.target.value }))}
                                    placeholder="Start Exploring"
                                />
                            </Field>
                            <Field>
                                <FieldLabel>Button Link</FieldLabel>
                                <Input
                                    value={form.heroButtonLink}
                                    onChange={(e) => setForm(f => ({ ...f, heroButtonLink: e.target.value }))}
                                    placeholder="/about"
                                />
                            </Field>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Mission Section</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Field>
                                <FieldLabel>Mission Title</FieldLabel>
                                <Input
                                    value={form.missionTitle}
                                    onChange={(e) => setForm(f => ({ ...f, missionTitle: e.target.value }))}
                                    placeholder="Our Mission"
                                />
                            </Field>
                            <Field>
                                <FieldLabel>Mission Image</FieldLabel>
                                <ImageUpload
                                    value={form.missionImage}
                                    onChange={(val: string) => setForm(f => ({ ...f, missionImage: val }))}
                                    placeholder="Mission image URL or upload"
                                />
                            </Field>
                        </div>
                        <Field>
                            <FieldLabel>Mission Description</FieldLabel>
                            <Textarea
                                value={form.missionDescription}
                                onChange={(e) => setForm(f => ({ ...f, missionDescription: e.target.value }))}
                                placeholder="Mission description"
                                rows={4}
                            />
                        </Field>
                    </CardContent>
                </Card>

                <div className="flex gap-4 sticky bottom-4 z-10 bg-background/80 backdrop-blur-sm p-4 border rounded-lg shadow-lg">
                    <Button type="submit" disabled={loading} className="w-32">{loading ? 'Saving...' : 'Save Changes'}</Button>
                </div>
            </form>
        </div>
    );
}
