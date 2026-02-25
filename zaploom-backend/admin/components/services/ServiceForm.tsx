'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { CKEditorComponent } from '@/components/editor/CKEditor';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormActionsBar } from '@/components/ui/form-actions-bar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Plus, Trash2 } from 'lucide-react';
import { ImageUpload } from '@/components/ui/image-upload';

// Remove inline FormActionsBar definition

// ... (rest of component)


const serviceSchema = z.object({
    title: z.string().min(1, 'Service title is required'),
    slug: z.string().min(1, 'Slug is required'),
    description: z.string().min(1, 'Description is required'),
    shortDescription: z.string().optional(),
    icon: z.string().optional(),
    serviceType: z.string().optional(),
    status: z.enum(['draft', 'published']),
    showOnHomePage: z.boolean().optional(),
    featured: z.boolean().optional(),
    image: z
        .object({
            url: z.string().optional(),
            alt: z.string().optional()
        })
        .optional(),
    seo: z
        .object({
            metaTitle: z.string().optional(),
            metaDescription: z.string().optional(),
            metaKeywords: z.array(z.string()).optional()
        })
        .optional()
    // priceRange is in the model but not in the form explicitly in the source provided, 
    // but the table shows price. I will add it if needed, or stick to what's in the source form.
    // The source form didn't show price inputs, so I'll follow the source form.
});

type ServiceFormData = z.infer<typeof serviceSchema>;

interface ServiceFormProps {
    initialData?: any;
    onSubmit: (data: ServiceFormData & { requiredDocuments: Array<{ icon: string; title: string; description: string }> }) => Promise<void>;
    isLoading?: boolean;
}

export function ServiceForm({ initialData, onSubmit, isLoading = false }: ServiceFormProps) {
    const [requiredDocuments, setRequiredDocuments] = useState<Array<{ icon: string; title: string; description: string }>>(
        initialData?.requiredDocuments?.length
            ? initialData.requiredDocuments.map((d: any) => ({
                icon: d.icon || 'description',
                title: d.title || '',
                description: d.description || ''
            }))
            : []
    );

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
        watch
    } = useForm<ServiceFormData>({
        resolver: zodResolver(serviceSchema),
        defaultValues: {
            title: initialData?.title || '',
            slug: initialData?.slug || '',
            description: initialData?.description || '',
            shortDescription: initialData?.shortDescription || '',
            icon: initialData?.icon || '',
            serviceType: initialData?.serviceType || '',
            status: initialData?.status || 'draft',
            showOnHomePage: initialData?.showOnHomePage === true,
            featured: initialData?.featured === true,
            image: initialData?.image || { url: '', alt: '' },
            seo: initialData?.seo || { metaTitle: '', metaDescription: '', metaKeywords: [] }
        }
    });

    const title = watch('title');

    useEffect(() => {
        if (title && !initialData) {
            const slug = title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');
            setValue('slug', slug);
        }
    }, [title, setValue, initialData]);

    const addDocument = () => {
        setRequiredDocuments((prev) => [...prev, { icon: 'description', title: '', description: '' }]);
    };

    const updateDocument = (index: number, field: 'icon' | 'title' | 'description', value: string) => {
        setRequiredDocuments((prev) => {
            const next = [...prev];
            next[index] = { ...next[index], [field]: value };
            return next;
        });
    };

    const removeDocument = (index: number) => {
        setRequiredDocuments((prev) => prev.filter((_, i) => i !== index));
    };

    const onFormSubmit = async (data: ServiceFormData) => {
        await onSubmit({ ...data, requiredDocuments });
        reset({
            title: '',
            slug: '',
            description: '',
            shortDescription: '',
            icon: '',
            serviceType: '',
            status: 'draft',
            showOnHomePage: false,
            image: { url: '', alt: '' },
            seo: { metaTitle: '', metaDescription: '', metaKeywords: [] }
        });
        setRequiredDocuments([]);
    };

    return (
        <form onSubmit={handleSubmit(onFormSubmit)} className='space-y-6 pb-24'>
            <Card>
                <CardHeader>
                    <CardTitle>Basic Information</CardTitle>
                    <CardDescription>Icon, title, description and service type (shown on card and detail page)</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    <div className='grid grid-cols-2 gap-4'>
                        <div className='space-y-2'>
                            <Label htmlFor='icon'>Icon (FontAwesome or Elegant Icon class)</Label>
                            <Input id='icon' {...register('icon')} placeholder='e.g., fa fa-laptop, icon_piechart, fa fa-mobile' />
                        </div>
                        <div className='space-y-2'>
                            <Label htmlFor='serviceType'>Service Type (category label)</Label>
                            <Input id='serviceType' {...register('serviceType')} placeholder='e.g., Taxation, Business Setup' />
                        </div>
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='title'>Service Title *</Label>
                        <Input id='title' {...register('title')} placeholder='e.g., GST Registration & Filing' />
                        {errors.title && <p className='text-sm text-destructive'>{errors.title.message}</p>}
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='slug'>Slug * (auto from title, edit if needed)</Label>
                        <Input id='slug' {...register('slug')} placeholder='e.g., gst-registration-filing' />
                        {errors.slug && <p className='text-sm text-destructive'>{errors.slug.message}</p>}
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='description'>Description *</Label>
                        <CKEditorComponent
                            editorKey={initialData?._id ?? 'new'}
                            value={watch('description') ?? ''}
                            onChange={(data) => setValue('description', data)}
                            placeholder='Brief description for card and detail page (HTML supported)'
                        />
                        {errors.description && <p className='text-sm text-destructive'>{errors.description.message}</p>}
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='shortDescription'>Short Description (optional)</Label>
                        <Textarea
                            id='shortDescription'
                            {...register('shortDescription')}
                            placeholder='One-line summary for service cards (falls back to description if empty)'
                            rows={2}
                            className='resize-none'
                        />
                    </div>
                    <div className='grid grid-cols-1 md:grid-cols-2 gap-4'>
                        <div className='space-y-2'>
                            <Label htmlFor='imageUrl'>Hero Image</Label>
                            <ImageUpload
                                value={watch('image.url') || ''}
                                onChange={(val: string) => setValue('image.url', val)}
                                placeholder='Hero image URL or upload...'
                            />
                        </div>
                        <div className='space-y-2'>
                            <Label htmlFor='imageAlt'>Hero Image Alt Text</Label>
                            <Input
                                id='imageAlt'
                                {...register('image.alt')}
                                placeholder='Accessibility description'
                            />
                        </div>
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='status'>Status</Label>
                        <Select
                            defaultValue={watch('status') || 'draft'}
                            onValueChange={(value) => setValue('status', value as 'draft' | 'published')}>
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value='draft'>Draft</SelectItem>
                                <SelectItem value='published'>Published</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input
                            type='checkbox'
                            id='showOnHomePage'
                            checked={watch('showOnHomePage') === true}
                            onChange={(e) => setValue('showOnHomePage', e.target.checked)}
                            className='rounded border-input'
                        />
                        <Label htmlFor='showOnHomePage' className='cursor-pointer'>Show on home page</Label>
                    </div>
                    <div className='flex items-center gap-2'>
                        <input
                            type='checkbox'
                            id='featured'
                            checked={watch('featured') === true}
                            onChange={(e) => setValue('featured', e.target.checked)}
                            className='rounded border-input'
                        />
                        <Label htmlFor='featured' className='cursor-pointer'>Mark as Featured (Show on home page)</Label>
                    </div>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>Required Documents</CardTitle>
                    <CardDescription>List of documents required for this service (shown on service detail page)</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    {requiredDocuments.map((doc, index) => (
                        <div key={index} className='p-4 border rounded-lg space-y-3'>
                            <div className='flex items-center justify-between'>
                                <Label>Document {index + 1}</Label>
                                <Button type='button' variant='ghost' size='sm' onClick={() => removeDocument(index)}>
                                    <Trash2 className='h-4 w-4 text-destructive' />
                                </Button>
                            </div>
                            <div className='grid grid-cols-1 md:grid-cols-3 gap-3'>
                                <div className='space-y-2'>
                                    <Label>Icon</Label>
                                    <Input
                                        value={doc.icon}
                                        onChange={(e) => updateDocument(index, 'icon', e.target.value)}
                                        placeholder='e.g., badge, fingerprint'
                                    />
                                </div>
                                <div className='space-y-2'>
                                    <Label>Title</Label>
                                    <Input
                                        value={doc.title}
                                        onChange={(e) => updateDocument(index, 'title', e.target.value)}
                                        placeholder='e.g., PAN Card'
                                    />
                                </div>
                                <div className='space-y-2 md:col-span-1'>
                                    <Label>Description</Label>
                                    <Input
                                        value={doc.description}
                                        onChange={(e) => updateDocument(index, 'description', e.target.value)}
                                        placeholder='Short description'
                                    />
                                </div>
                            </div>
                        </div>
                    ))}
                    <Button type='button' variant='outline' onClick={addDocument}>
                        <Plus className='h-4 w-4 mr-2' />
                        Add Document
                    </Button>
                </CardContent>
            </Card>

            <Card>
                <CardHeader>
                    <CardTitle>SEO</CardTitle>
                    <CardDescription>Meta title, description and keywords for this service</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    <div className='space-y-2'>
                        <Label htmlFor='metaTitle'>Meta Title</Label>
                        <Input id='metaTitle' {...register('seo.metaTitle')} placeholder='e.g., GST Registration - theefiling.com' />
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='metaDescription'>Meta Description</Label>
                        <Textarea
                            id='metaDescription'
                            {...register('seo.metaDescription')}
                            placeholder='SEO description'
                            rows={2}
                            className='resize-none'
                        />
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='metaKeywords'>Meta Keywords (comma-separated)</Label>
                        <Input
                            id='metaKeywords'
                            value={Array.isArray(watch('seo.metaKeywords')) ? (watch('seo.metaKeywords') || []).join(', ') : ''}
                            onChange={(e) =>
                                setValue(
                                    'seo.metaKeywords',
                                    e.target.value
                                        .split(',')
                                        .map((k) => k.trim())
                                        .filter(Boolean)
                                )
                            }
                            placeholder='gst, registration, filing'
                        />
                    </div>
                </CardContent>
            </Card>

            <FormActionsBar>
                <Button type='button' variant='outline' onClick={() => window.history.back()}>
                    Cancel
                </Button>
                <Button type='submit' disabled={isLoading}>
                    {isLoading ? 'Saving...' : 'Save Service'}
                </Button>
            </FormActionsBar>
        </form>
    );
}
