'use client';

import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { FormActionsBar } from '@/components/ui/form-actions-bar';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { CKEditorComponent } from '@/components/editor/CKEditor';
import { Upload } from 'lucide-react';
import { uploadAPI, getImageUrl } from '@/lib/api-client';
import { toast } from 'sonner';
import { ImageUpload } from '@/components/ui/image-upload';

// FormActionsBar removed (imported)


const blogSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    slug: z.string().min(1, 'Slug is required'),
    description: z.string().optional(),
    category: z.string().optional(),
    featuredImage: z.string().optional(),
    status: z.enum(['draft', 'published']),
    content: z.string().min(1, 'Content is required'),
    authorBio: z.string().optional(),
    authorImage: z.string().optional(),
    ctaHeading: z.string().optional(),
    ctaDescription: z.string().optional(),
    ctaPrimaryLabel: z.string().optional(),
    ctaPrimaryHref: z.string().optional(),
    ctaSecondaryLabel: z.string().optional(),
    ctaSecondaryHref: z.string().optional(),
    metaTitle: z.string().optional(),
    metaDescription: z.string().optional(),
    metaKeywords: z.array(z.string()).optional()
});

type BlogFormData = z.infer<typeof blogSchema>;

interface BlogFormProps {
    initialData?: any;
    onSubmit: (data: BlogFormData) => Promise<void>;
    isLoading?: boolean;
}

export function BlogForm({ initialData, onSubmit, isLoading = false }: BlogFormProps) {
    const [featuredImageUrl, setFeaturedImageUrl] = useState(initialData?.featuredImage || '');
    const [authorImageUrl, setAuthorImageUrl] = useState(initialData?.authorImage || '');
    const [slugManuallyEdited, setSlugManuallyEdited] = useState(false);
    const [isUploadingFeatured, setIsUploadingFeatured] = useState(false);
    const [isUploadingAuthor, setIsUploadingAuthor] = useState(false);

    const {
        register,
        handleSubmit,
        formState: { errors },
        setValue,
        reset,
        watch
    } = useForm<BlogFormData>({
        resolver: zodResolver(blogSchema),
        defaultValues: {
            title: initialData?.title || '',
            slug: initialData?.slug || '',
            description: initialData?.description || initialData?.excerpt || '',
            category: initialData?.category || '',
            featuredImage: initialData?.featuredImage || '',
            status: initialData?.status || 'draft',
            content: initialData?.content || '',
            authorBio: initialData?.authorBio || '',
            authorImage: initialData?.authorImage || '',
            ctaHeading: initialData?.ctaHeading || '',
            ctaDescription: initialData?.ctaDescription || '',
            ctaPrimaryLabel: initialData?.ctaPrimaryLabel || '',
            ctaPrimaryHref: initialData?.ctaPrimaryHref || '',
            ctaSecondaryLabel: initialData?.ctaSecondaryLabel || '',
            ctaSecondaryHref: initialData?.ctaSecondaryHref || '',
            metaTitle: initialData?.metaTitle || '',
            metaDescription: initialData?.metaDescription || '',
            metaKeywords: initialData?.metaKeywords || []
        }
    });

    const title = watch('title');

    useEffect(() => {
        if (title && !slugManuallyEdited) {
            const slug = title
                .toLowerCase()
                .replace(/[^a-z0-9]+/g, '-')
                .replace(/(^-|-$)/g, '');
            setValue('slug', slug);
        }
    }, [title, setValue, slugManuallyEdited]);

    const onFormSubmit = async (data: BlogFormData) => {
        await onSubmit(data);
        reset({
            title: '',
            slug: '',
            description: '',
            category: '',
            featuredImage: '',
            status: 'draft',
            content: '',
            authorBio: '',
            authorImage: '',
            ctaHeading: '',
            ctaDescription: '',
            ctaPrimaryLabel: '',
            ctaPrimaryHref: '',
            ctaSecondaryLabel: '',
            ctaSecondaryHref: '',
            metaTitle: '',
            metaDescription: '',
            metaKeywords: []
        });
        setFeaturedImageUrl('');
        setAuthorImageUrl('');
    };

    return (
        <form onSubmit={handleSubmit(onFormSubmit)} className='space-y-6 w-full pb-24'>
            {/* Card / Listing fields: image, type, title, desc */}
            <Card>
                <CardHeader>
                    <CardTitle>Card / Listing</CardTitle>
                    <CardDescription>Image, type (category), title, description – shown on blog listing cards</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    <div className='grid grid-cols-2 gap-4'>
                        <div className='space-y-2'>
                            <Label htmlFor='category'>Type (Category)</Label>
                            <Input id='category' {...register('category')} placeholder='e.g., Tax Tips' />
                        </div>
                        <div className='space-y-2'>
                            <Label htmlFor='status'>Status</Label>
                            <Select defaultValue={watch('status') || 'draft'} onValueChange={(v) => setValue('status', v as 'draft' | 'published')}>
                                <SelectTrigger>
                                    <SelectValue />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value='draft'>Draft</SelectItem>
                                    <SelectItem value='published'>Published</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='title'>Title *</Label>
                        <Input id='title' {...register('title')} placeholder='Blog title' />
                        {errors.title && <p className='text-sm text-destructive'>{errors.title.message}</p>}
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='slug'>Slug * (auto from title)</Label>
                        <Input id='slug' {...register('slug')} placeholder='blog-slug' onBlur={() => setSlugManuallyEdited(true)} />
                        {errors.slug && <p className='text-sm text-destructive'>{errors.slug.message}</p>}
                    </div>
                    <div className='space-y-2'>
                        <Label htmlFor='description'>Description (card & meta)</Label>
                        <Textarea
                            id='description'
                            {...register('description')}
                            placeholder='Short description for card'
                            rows={2}
                            className='resize-none'
                        />
                    </div>
                    <div className='space-y-2'>
                        <Label>Featured Image (card & detail)</Label>
                        <ImageUpload
                            value={watch('featuredImage') || ''}
                            onChange={(val: string) => setValue('featuredImage', val)}
                            placeholder='Featured image URL or upload...'
                        />
                    </div>
                </CardContent>
            </Card>

            {/* Content */}
            <Card>
                <CardHeader>
                    <CardTitle>Content</CardTitle>
                    <CardDescription>Article body (detail page)</CardDescription>
                </CardHeader>
                <CardContent>
                    <Label>Content *</Label>
                    <CKEditorComponent
                        key={initialData?._id ?? 'new'}
                        value={watch('content') ?? ''}
                        onChange={(data) => setValue('content', data)}
                    />
                    {errors.content && <p className='text-sm text-destructive'>{errors.content.message}</p>}
                </CardContent>
            </Card>

            {/* Author (detail) */}
            <Card>
                <CardHeader>
                    <CardTitle>Author Section</CardTitle>
                    <CardDescription>Bio and image shown on detail page</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    <div className='space-y-2'>
                        <Label>Author Bio</Label>
                        <Textarea
                            id='authorBio'
                            {...register('authorBio')}
                            placeholder='Short bio for author block'
                            rows={3}
                            className='resize-none'
                        />
                    </div>
                    <div className='space-y-2'>
                        <Label>Author Image</Label>
                        <ImageUpload
                            value={watch('authorImage') || ''}
                            onChange={(val: string) => setValue('authorImage', val)}
                            placeholder='Author image URL or upload...'
                        />
                    </div>
                </CardContent>
            </Card>

            {/* SEO */}
            <Card>
                <CardHeader>
                    <CardTitle>SEO</CardTitle>
                    <CardDescription>Meta title, description, keywords</CardDescription>
                </CardHeader>
                <CardContent className='space-y-4'>
                    <div className='space-y-2'>
                        <Label>Meta Title</Label>
                        <Input id='metaTitle' {...register('metaTitle')} placeholder='SEO title' />
                    </div>
                    <div className='space-y-2'>
                        <Label>Meta Description</Label>
                        <Textarea
                            id='metaDescription'
                            {...register('metaDescription')}
                            placeholder='SEO description'
                            rows={2}
                            className='resize-none'
                        />
                    </div>
                    <div className='space-y-2'>
                        <Label>Meta Keywords (comma-separated)</Label>
                        <Input
                            value={Array.isArray(watch('metaKeywords')) ? (watch('metaKeywords') || []).join(', ') : ''}
                            onChange={(e) =>
                                setValue(
                                    'metaKeywords',
                                    e.target.value
                                        .split(',')
                                        .map((k) => k.trim())
                                        .filter(Boolean)
                                )
                            }
                            placeholder='tax, tips, compliance'
                        />
                    </div>
                </CardContent>
            </Card>

            <FormActionsBar>
                <Button type='button' variant='outline' onClick={() => window.history.back()}>
                    Cancel
                </Button>
                <Button type='submit' disabled={isLoading}>
                    {isLoading ? 'Saving...' : 'Save'}
                </Button>
            </FormActionsBar>
        </form>
    );
}
