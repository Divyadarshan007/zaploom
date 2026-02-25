'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { portfolioAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Plus, X } from 'lucide-react';
import { ImageUpload } from '@/components/ui/image-upload';
import { CKEditorComponent } from '@/components/editor/CKEditor';

export default function EditPortfolioPage() {
    const router = useRouter();
    const params = useParams();
    const id = params?.id as string;
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);
    const [point, setPoint] = useState('');
    const formatLegacyDescription = (text: string) => {
        if (!text) return '';
        if (text.includes('<') && (text.includes('</') || text.includes('/>'))) return text;

        const lines = text.split('\n');
        let html = '';
        let inList = false;

        lines.forEach(line => {
            const trimmedLine = line.trim();
            const headerMatch = trimmedLine.match(/^([\uD800-\uDBFF][\uDC00-\uDFFF]|[\u2600-\u27B7]|🚀|🎯|🧩|🧪|🔧|🧱|⚙️|📈|🎓|🔁|✅)\s+(.*)/);

            if (headerMatch) {
                if (inList) { html += '</ul>'; inList = false; }
                html += `<h4>${trimmedLine}</h4>`;
            } else if (trimmedLine.startsWith('✅') || trimmedLine.startsWith('•') || trimmedLine.startsWith('-') || trimmedLine.match(/^[📸🧾🤖🟩🔬💯🏷️🧠📡🖼️💾🎨]/)) {
                if (!inList) { html += '<ul>'; inList = true; }
                html += `<li>${trimmedLine}</li>`;
            } else if (trimmedLine === '') {
                if (inList) { html += '</ul>'; inList = false; }
                html += '<br/>';
            } else {
                if (inList) { html += '</ul>'; inList = false; }
                html += `<p>${trimmedLine}</p>`;
            }
        });
        if (inList) html += '</ul>';
        return html;
    };
    const [form, setForm] = useState({
        title: '',
        subtitle: '',
        summary: '',
        description: '',
        points: [] as string[],
        image: '',
        playStoreLink: '#',
        appStoreLink: '#',
        readMoreLink: '#',
        websiteLink: '#',
        category: '',
        order: 0,
        isActive: true,
        featured: false,
        status: 'draft',
    });

    useEffect(() => {
        if (!id) return;
        portfolioAPI.getById(id)
            .then((res) => {
                const p = res.data?.portfolio ?? res.data;
                if (p) {
                    setForm({
                        title: p.title ?? '',
                        subtitle: p.subtitle ?? '',
                        summary: p.summary ?? '',
                        description: formatLegacyDescription(p.description ?? ''),
                        points: p.points ?? [],
                        image: p.image ?? '',
                        playStoreLink: p.playStoreLink ?? '#',
                        appStoreLink: p.appStoreLink ?? '#',
                        readMoreLink: p.readMoreLink ?? '#',
                        websiteLink: p.websiteLink ?? '#',
                        category: p.category ?? '',
                        order: p.order ?? 0,
                        isActive: p.isActive ?? true,
                        featured: p.featured ?? false,
                        status: p.status ?? 'draft',
                    });
                }
            })
            .catch(() => toast.error('Failed to load portfolio'))
            .finally(() => setFetching(false));
    }, [id]);

    const addPoint = () => {
        if (!point.trim()) return;
        setForm(f => ({ ...f, points: [...f.points, point.trim()] }));
        setPoint('');
    };

    const removePoint = (index: number) => {
        setForm(f => ({ ...f, points: f.points.filter((_, i) => i !== index) }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await portfolioAPI.update(id, form);
            toast.success('Portfolio updated');
            // Form reset removed to prevent "controlled to uncontrolled" warning and keep user on the same data
        } catch (err: any) {
            const msg = err.response?.data?.message || 'Update failed';
            toast.error(String(msg));
        } finally {
            setLoading(false);
        }
    };

    if (fetching) {
        return (
            <div className="space-y-4">
                <Skeleton className="h-8 w-48" />
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Skeleton className="h-96 w-full" />
                    <Skeleton className="h-96 w-full" />
                </div>
            </div>
        );
    }

    return (
        <div className="pb-10">
            <h2 className="text-2xl font-bold tracking-tight">Edit Portfolio</h2>
            <p className="text-muted-foreground mb-6">Update portfolio project details.</p>

            <form onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                        <CardHeader><CardTitle>Basic Information</CardTitle></CardHeader>
                        <CardContent>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel>Title</FieldLabel>
                                    <Input
                                        value={form.title || ''}
                                        onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                                        required
                                        placeholder="Project title"
                                    />
                                </Field>
                                <Field>
                                    <FieldLabel>Subtitle</FieldLabel>
                                    <Input
                                        value={form.subtitle || ''}
                                        onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))}
                                        placeholder="Brief subtitle"
                                    />
                                </Field>
                                <Field>
                                    <FieldLabel>Category</FieldLabel>
                                    <Input
                                        value={form.category || ''}
                                        onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                                        placeholder="e.g. Web Development"
                                    />
                                </Field>
                                <Field>
                                    <FieldLabel>Summary</FieldLabel>
                                    <Textarea
                                        value={form.summary || ''}
                                        onChange={(e) => setForm((f) => ({ ...f, summary: e.target.value }))}
                                        placeholder="Project summary"
                                        rows={4}
                                    />
                                </Field>
                                <Field>
                                    <FieldLabel>Portfolio Image</FieldLabel>
                                    <ImageUpload
                                        value={form.image || ''}
                                        onChange={(val: string) => setForm((f) => ({ ...f, image: val }))}
                                        placeholder="Image URL or upload..."
                                    />
                                </Field>
                            </FieldGroup>
                        </CardContent>
                    </Card>

                    <Card>
                        <CardHeader><CardTitle>Links & Settings</CardTitle></CardHeader>
                        <CardContent>
                            <FieldGroup>
                                <div className="grid grid-cols-2 gap-4">
                                    <Field>
                                        <FieldLabel>Play Store</FieldLabel>
                                        <Input
                                            value={form.playStoreLink || ''}
                                            onChange={(e) => setForm((f) => ({ ...f, playStoreLink: e.target.value }))}
                                        />
                                    </Field>
                                    <Field>
                                        <FieldLabel>App Store</FieldLabel>
                                        <Input
                                            value={form.appStoreLink || ''}
                                            onChange={(e) => setForm((f) => ({ ...f, appStoreLink: e.target.value }))}
                                        />
                                    </Field>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <Field>
                                        <FieldLabel>Website</FieldLabel>
                                        <Input
                                            value={form.websiteLink || ''}
                                            onChange={(e) => setForm((f) => ({ ...f, websiteLink: e.target.value }))}
                                        />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Read More</FieldLabel>
                                        <Input
                                            value={form.readMoreLink || ''}
                                            onChange={(e) => setForm((f) => ({ ...f, readMoreLink: e.target.value }))}
                                        />
                                    </Field>
                                </div>
                                <div className="grid grid-cols-2 gap-4">
                                    <Field>
                                        <FieldLabel>Order</FieldLabel>
                                        <Input
                                            type="number"
                                            value={form.order || 0}
                                            onChange={(e) => setForm((f) => ({ ...f, order: parseInt(e.target.value) || 0 }))}
                                        />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Status</FieldLabel>
                                        <select
                                            className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-sm transition-colors file:border-0 file:bg-transparent file:text-sm file:font-medium placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                                            value={form.status || 'draft'}
                                            onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                                        >
                                            <option value="draft">Draft</option>
                                            <option value="published">Published</option>
                                        </select>
                                    </Field>
                                </div>
                                <div className="flex items-center space-x-2 mt-2">
                                    <input
                                        type="checkbox"
                                        id="isActive"
                                        checked={!!form.isActive}
                                        onChange={(e) => setForm(f => ({ ...f, isActive: e.target.checked }))}
                                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                    />
                                    <label htmlFor="isActive" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        Active (Visible on frontend if published)
                                    </label>
                                </div>
                                <div className="flex items-center space-x-2 mt-2">
                                    <input
                                        type="checkbox"
                                        id="featured"
                                        checked={!!form.featured}
                                        onChange={(e) => setForm(f => ({ ...f, featured: e.target.checked }))}
                                        className="h-4 w-4 rounded border-gray-300 text-primary focus:ring-primary"
                                    />
                                    <label htmlFor="featured" className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70">
                                        Featured (Show on home page)
                                    </label>
                                </div>
                            </FieldGroup>
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader>
                            <CardTitle>Detailed Description</CardTitle>
                            <p className="text-xs text-muted-foreground mt-1">
                                Legacy headings (lines starting with 🚀, 🎯, ✅ etc.) have been converted to formatted text.
                            </p>
                        </CardHeader>
                        <CardContent>
                            <CKEditorComponent
                                value={form.description || ''}
                                onChange={(val) => setForm(f => ({ ...f, description: val }))}
                                placeholder="Write a detailed project description..."
                            />
                        </CardContent>
                    </Card>

                    <Card className="lg:col-span-2">
                        <CardHeader><CardTitle>Key Features / Points</CardTitle></CardHeader>
                        <CardContent>
                            <div className="flex gap-2 mb-4">
                                <Input
                                    value={point || ''}
                                    onChange={(e) => setPoint(e.target.value)}
                                    placeholder="Add a point..."
                                    onKeyDown={(e) => e.key === 'Enter' && (e.preventDefault(), addPoint())}
                                />
                                <Button type="button" onClick={addPoint} variant="secondary">
                                    <Plus className="h-4 w-4 mr-2" /> Add
                                </Button>
                            </div>
                            <div className="flex flex-wrap gap-2">
                                {form.points.map((p, i) => (
                                    <Badge key={i} variant="outline" className="pl-3 py-1 gap-1">
                                        {p}
                                        <button type="button" onClick={() => removePoint(i)} className="hover:text-destructive">
                                            <X className="h-3 w-3" />
                                        </button>
                                    </Badge>
                                ))}
                                {form.points.length === 0 && <p className="text-sm text-muted-foreground">No points added yet.</p>}
                            </div>
                        </CardContent>
                    </Card>
                </div>

                <div className="flex gap-2 mt-6">
                    <Button type="submit" disabled={loading}>
                        {loading ? 'Saving...' : 'Update Portfolio'}
                    </Button>
                    <Button type="button" variant="outline" onClick={() => router.push('/admin/portfolios')}>
                        Cancel
                    </Button>
                </div>
            </form>
        </div>
    );
}
