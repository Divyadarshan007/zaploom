'use client';

import { useState, useEffect } from 'react';
import { aboutAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { Badge } from '@/components/ui/badge';
import { toast } from 'sonner';
import { Plus, X, User, BarChart3, Trash2, Upload } from 'lucide-react';
import { uploadAPI, getImageUrl } from '@/lib/api-client';
import { ImageUpload } from '@/components/ui/image-upload';

const DEFAULT_MISSION_TITLE = 'Our Mission';
const DEFAULT_MISSION_DESC = 'To empower businesses with innovative digital solutions — from intelligent AI integrations and scalable web platforms to stunning UI/UX design and data-driven marketing strategies — enabling our clients to thrive in an ever-evolving digital landscape.';
const DEFAULT_MISSION_POINTS = [
    'Deliver cutting-edge AI-powered solutions that automate and optimize business processes.',
    'Build robust, scalable web and mobile platforms tailored to your unique needs.',
    'Create visually stunning UI/UX designs that captivate and convert.',
    'Drive measurable growth through data-driven SEO and digital marketing.',
    'Provide end-to-end custom software development for CRM, SaaS, and enterprise systems.',
];
const DEFAULT_WHY_TITLE = 'Why Choose Us';
const DEFAULT_WHY_SUBTITLE = "We're Your Partner in Your Success";
const DEFAULT_WHY_POINTS = [
    'AI-Driven Innovation: Pioneering intelligent solutions using LLMs and predictive analytics.',
    'Scalable Ecosystems: Building robust web and mobile platforms that grow with you.',
    'Data-Driven Intelligence: Transforming complex data into actionable strategic insights.',
    'Bespoke Software Solutions: Tailoring CRM, SaaS, and ERP systems for your needs.',
    'Premium Design & UX: Delivering sophisticated aesthetics with seamless engagement.',
    'Strategic Growth Partnership: Bridging the gap between engineering and growth.',
];

const populateForm = (data: any) => ({
    heroTitle: data.heroTitle || '',
    heroDescription: data.heroDescription || '',
    heroImage: data.heroImage || '',
    heroButtonText: data.heroButtonText || 'Start Exploring',
    heroButtonLink: data.heroButtonLink || '/about',
    missionTitle: data.missionTitle || DEFAULT_MISSION_TITLE,
    missionDescription: data.missionDescription || DEFAULT_MISSION_DESC,
    missionImage: data.missionImage || '',
    missionPoints: data.missionPoints?.length > 0 ? data.missionPoints : DEFAULT_MISSION_POINTS,
    whyChooseUsTitle: data.whyChooseUsTitle || DEFAULT_WHY_TITLE,
    whyChooseUsSubtitle: data.whyChooseUsSubtitle || DEFAULT_WHY_SUBTITLE,
    whyChooseUsPoints: data.whyChooseUsPoints?.length > 0 ? data.whyChooseUsPoints : DEFAULT_WHY_POINTS,
    whyChooseUsImage: data.whyChooseUsImage || '',
    teamMembers: data.teamMembers ?? [],
    stats: data.stats ?? [],
    isActive: data.isActive ?? true,
});

export default function AboutPage() {
    const [loading, setLoading] = useState(false);
    const [fetching, setFetching] = useState(true);

    // Dynamic fields state
    const [newPoint, setNewPoint] = useState('');
    const [newWhyPoint, setNewWhyPoint] = useState('');

    const [form, setForm] = useState({
        heroTitle: '',
        heroDescription: '',
        heroImage: '',
        heroButtonText: '',
        heroButtonLink: '',
        missionTitle: '',
        missionDescription: '',
        missionImage: '',
        missionPoints: [] as string[],
        whyChooseUsTitle: '',
        whyChooseUsSubtitle: '',
        whyChooseUsPoints: [] as string[],
        whyChooseUsImage: '',
        teamMembers: [] as any[],
        stats: [] as any[],
        isActive: true,
    });

    useEffect(() => {
        aboutAPI.get()
            .then((res) => {
                const data = res.data?.about || res.data || {};
                if (data) {
                    setForm(populateForm(data));
                }
            })
            .catch(() => toast.error('Failed to load About data'))
            .finally(() => setFetching(false));
    }, []);

    // Handlers for Mission Points
    const addPoint = () => {
        if (!newPoint.trim()) return;
        setForm(f => ({ ...f, missionPoints: [...f.missionPoints, newPoint.trim()] }));
        setNewPoint('');
    };

    const removePoint = (index: number) => {
        setForm(f => ({ ...f, missionPoints: f.missionPoints.filter((_, i) => i !== index) }));
    };

    // Handlers for Why Choose Us Points
    const addWhyPoint = () => {
        if (!newWhyPoint.trim()) return;
        setForm(f => ({ ...f, whyChooseUsPoints: [...f.whyChooseUsPoints, newWhyPoint.trim()] }));
        setNewWhyPoint('');
    };

    const removeWhyPoint = (index: number) => {
        setForm(f => ({ ...f, whyChooseUsPoints: f.whyChooseUsPoints.filter((_, i) => i !== index) }));
    };

    // Handlers for Team Members
    const addTeamMember = () => {
        const newMember = { name: '', role: '', image: '', socialLinks: { facebook: '#', twitter: '#', instagram: '#', linkedin: '#' } };
        setForm(f => ({ ...f, teamMembers: [...f.teamMembers, newMember] }));
    };

    const removeTeamMember = (index: number) => {
        setForm(f => ({ ...f, teamMembers: f.teamMembers.filter((_, i) => i !== index) }));
    };

    const updateTeamMember = (index: number, field: string, value: string) => {
        const updatedTeam = [...form.teamMembers];
        updatedTeam[index] = { ...updatedTeam[index], [field]: value };
        setForm(f => ({ ...f, teamMembers: updatedTeam }));
    };

    // Handlers for Stats
    const addStat = () => {
        setForm(f => ({ ...f, stats: [...f.stats, { label: '', value: '' }] }));
    };

    const removeStat = (index: number) => {
        setForm(f => ({ ...f, stats: f.stats.filter((_, i) => i !== index) }));
    };

    const updateStat = (index: number, field: string, value: string) => {
        const updatedStats = [...form.stats];
        updatedStats[index] = { ...updatedStats[index], [field]: value };
        setForm(f => ({ ...f, stats: updatedStats }));
    };

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        try {
            await aboutAPI.update(form);
            // Re-fetch saved data so form stays populated with DB values
            const res = await aboutAPI.get();
            const data = res.data?.about || res.data || {};
            setForm(populateForm(data));
            toast.success('About page updated');
        } catch (err: any) {
            toast.error(err.response?.data?.message || 'Update failed');
        } finally {
            setLoading(false);
        }
    };

    if (fetching) return <div className="space-y-4"><Skeleton className="h-8 w-48" /><Skeleton className="h-96 w-full" /></div>;

    return (
        <div className="pb-10">
            <h2 className="text-2xl font-bold tracking-tight">About Page Content</h2>
            <p className="text-muted-foreground mb-6">Manage the content for the About page.</p>

            <form onSubmit={handleSubmit} className="space-y-8">
                <Card>
                    <CardHeader><CardTitle>Hero Section</CardTitle></CardHeader>
                    <CardContent className="space-y-4">
                        <Field>
                            <FieldLabel>Hero Title</FieldLabel>
                            <Input value={form.heroTitle} onChange={(e) => setForm(f => ({ ...f, heroTitle: e.target.value }))} placeholder="Title for hero section" />
                        </Field>
                        <Field>
                            <FieldLabel>Hero Description</FieldLabel>
                            <Textarea value={form.heroDescription} onChange={(e) => setForm(f => ({ ...f, heroDescription: e.target.value }))} placeholder="Description for hero section" rows={3} />
                        </Field>
                        <Field>
                            <FieldLabel>Hero Button Text</FieldLabel>
                            <Input value={form.heroButtonText} onChange={(e) => setForm(f => ({ ...f, heroButtonText: e.target.value }))} placeholder="e.g. Start Exploring" />
                        </Field>
                        <Field>
                            <FieldLabel>Hero Button Link</FieldLabel>
                            <Input value={form.heroButtonLink} onChange={(e) => setForm(f => ({ ...f, heroButtonLink: e.target.value }))} placeholder="e.g. /about or https://example.com" />
                        </Field>
                        <Field>
                            <FieldLabel>Hero Image</FieldLabel>
                            <ImageUpload
                                value={form.heroImage}
                                onChange={(val: string) => setForm(f => ({ ...f, heroImage: val }))}
                                placeholder="Hero image URL or upload"
                            />
                        </Field>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Mission Section</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Field>
                                <FieldLabel>Mission Title</FieldLabel>
                                <Input value={form.missionTitle} onChange={(e) => setForm(f => ({ ...f, missionTitle: e.target.value }))} placeholder="Mission section title" />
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
                            <Textarea value={form.missionDescription} onChange={(e) => setForm(f => ({ ...f, missionDescription: e.target.value }))} placeholder="Mission description" rows={4} />
                        </Field>

                        <div className="space-y-3">
                            <FieldLabel>Mission Points</FieldLabel>
                            <div className="flex gap-2">
                                <Input value={newPoint} onChange={(e) => setNewPoint(e.target.value)} placeholder="Add a mission point..." onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addPoint())} />
                                <Button type="button" onClick={addPoint} variant="secondary"><Plus className="h-4 w-4 mr-2" /> Add</Button>
                            </div>
                            <div className="flex flex-wrap gap-2 mt-2">
                                {form.missionPoints.map((p, i) => (
                                    <Badge key={i} variant="outline" className="pl-3 py-1 gap-1">
                                        {p}
                                        <button type="button" onClick={() => removePoint(i)} className="hover:text-destructive"><X className="h-3 w-3" /></button>
                                    </Badge>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader><CardTitle>Why Choose Us Section</CardTitle></CardHeader>
                    <CardContent className="space-y-6">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                            <Field>
                                <FieldLabel>Title</FieldLabel>
                                <Input value={form.whyChooseUsTitle} onChange={(e) => setForm(f => ({ ...f, whyChooseUsTitle: e.target.value }))} placeholder="Why Choose Us" />
                            </Field>
                            <Field>
                                <FieldLabel>Subtitle</FieldLabel>
                                <Input value={form.whyChooseUsSubtitle} onChange={(e) => setForm(f => ({ ...f, whyChooseUsSubtitle: e.target.value }))} placeholder="e.g. We're Your Partner in Your Success" />
                            </Field>
                        </div>
                        <Field>
                            <FieldLabel>Image</FieldLabel>
                            <ImageUpload
                                value={form.whyChooseUsImage}
                                onChange={(val: string) => setForm(f => ({ ...f, whyChooseUsImage: val }))}
                                placeholder="Why Choose Us image URL or upload"
                            />
                        </Field>

                        <div className="space-y-3">
                            <FieldLabel>Points</FieldLabel>
                            <div className="flex gap-2">
                                <Input value={newWhyPoint} onChange={(e) => setNewWhyPoint(e.target.value)} placeholder="Add a why choose us point..." onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addWhyPoint())} />
                                <Button type="button" onClick={addWhyPoint} variant="secondary"><Plus className="h-4 w-4 mr-2" /> Add</Button>
                            </div>
                            <div className="space-y-2 mt-2">
                                {form.whyChooseUsPoints.map((p, i) => (
                                    <div key={i} className="flex items-center gap-2 p-2 border rounded-md">
                                        <span className="flex-1 text-sm">{p}</span>
                                        <button type="button" onClick={() => removeWhyPoint(i)} className="hover:text-destructive shrink-0"><X className="h-4 w-4" /></button>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Team Members</CardTitle>
                        <Button type="button" onClick={addTeamMember} variant="outline" size="sm"><Plus className="h-4 w-4 mr-2" /> Add Member</Button>
                    </CardHeader>
                    <CardContent className="space-y-6">
                        {form.teamMembers.map((member, i) => (
                            <div key={i} className="p-4 border rounded-lg relative space-y-4">
                                <Button type="button" onClick={() => removeTeamMember(i)} variant="ghost" className="h-8 w-8 p-0 absolute top-2 right-2 text-destructive"><Trash2 className="h-4 w-4" /></Button>
                                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                                    <Field>
                                        <FieldLabel>Name</FieldLabel>
                                        <Input value={member.name} onChange={(e) => updateTeamMember(i, 'name', e.target.value)} placeholder="Member name" />
                                    </Field>
                                    <Field>
                                        <FieldLabel>Role</FieldLabel>
                                        <Input value={member.role} onChange={(e) => updateTeamMember(i, 'role', e.target.value)} placeholder="Member role" />
                                    </Field>
                                </div>
                                <Field>
                                    <FieldLabel>Member Image</FieldLabel>
                                    <ImageUpload
                                        value={member.image}
                                        onChange={(val: string) => updateTeamMember(i, 'image', val)}
                                        placeholder="Member image URL or upload"
                                    />
                                </Field>
                            </div>
                        ))}
                        {form.teamMembers.length === 0 && <p className="text-center text-sm text-muted-foreground py-4">No team members added.</p>}
                    </CardContent>
                </Card>

                <Card>
                    <CardHeader className="flex flex-row items-center justify-between">
                        <CardTitle>Stats</CardTitle>
                        <Button type="button" onClick={addStat} variant="outline" size="sm"><Plus className="h-4 w-4 mr-2" /> Add Stat</Button>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        {form.stats.map((stat, i) => (
                            <div key={i} className="flex gap-4 items-end border p-3 rounded-md">
                                <Field className="flex-1">
                                    <FieldLabel>Label</FieldLabel>
                                    <Input value={stat.label} onChange={(e) => updateStat(i, 'label', e.target.value)} placeholder="e.g. Happy Clients" />
                                </Field>
                                <Field className="flex-1">
                                    <FieldLabel>Value</FieldLabel>
                                    <Input value={stat.value} onChange={(e) => updateStat(i, 'value', e.target.value)} placeholder="e.g. 500+" />
                                </Field>
                                <Button type="button" onClick={() => removeStat(i)} variant="ghost" className="h-8 w-8 p-0 text-destructive mb-1"><Trash2 className="h-4 w-4" /></Button>
                            </div>
                        ))}
                        {form.stats.length === 0 && <p className="text-center text-sm text-muted-foreground py-4">No stats added.</p>}
                    </CardContent>
                </Card>

                <div className="flex items-center gap-2 px-1">
                    <input type="checkbox" id="isActive" checked={form.isActive} onChange={(e) => setForm(f => ({ ...f, isActive: e.target.checked }))} className="h-4 w-4 rounded border-gray-300" />
                    <label htmlFor="isActive" className="text-sm font-medium">Page Content Active</label>
                </div>

                <div className="flex gap-4 sticky bottom-4 z-10 bg-background/80 backdrop-blur-sm p-4 border rounded-lg shadow-lg">
                    <Button type="submit" disabled={loading} className="w-32">{loading ? 'Saving...' : 'Save Changes'}</Button>
                </div>
            </form>
        </div>
    );
}
