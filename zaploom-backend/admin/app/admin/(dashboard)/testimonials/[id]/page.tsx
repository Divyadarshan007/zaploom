'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { testimonialAPI, uploadAPI, getImageUrl } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { FormActionsBar } from '@/components/ui/form-actions-bar';
import { Label } from '@/components/ui/label';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';
import { ImageUpload } from '@/components/ui/image-upload';
import { Textarea } from '@/components/ui/textarea';

// FormActionsBar removed (imported)


export default function EditTestimonialPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    name: '',
    designation: '',
    content: '',
    mediaType: 'none' as 'image' | 'video' | 'none',
    image: '',
    video: '',
    isActive: true,
    showOnHomePage: false,
    featured: false,
    order: 0
  });

  useEffect(() => {
    if (!id) return;
    testimonialAPI
      .getById(id)
      .then((res) => {
        const t = res.data?.testimonial;
        if (t) {
          const mediaType =
            t.mediaType === 'video' ? 'video' : t.mediaType === 'image' ? 'image' : t.video ? 'video' : t.image ? 'image' : 'none';
          setForm({
            name: t.name ?? '',
            designation: t.designation ?? '',
            content: t.content ?? '',
            mediaType,
            image: t.image ?? '',
            video: t.video ?? '',
            isActive: t.isActive !== false,
            showOnHomePage: t.showOnHomePage === true,
            featured: t.featured === true,
            order: typeof t.order === 'number' ? t.order : 0
          });
        }
      })
      .catch(() => toast.error('Failed to load'))
      .finally(() => setFetching(false));
  }, [id]);

  // Form handling

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim()) {
      toast.error('Name is required');
      return;
    }
    if (form.mediaType === 'image' && !form.image) {
      toast.error('Upload an image or choose Video and add YouTube Shorts link');
      return;
    }
    if (form.mediaType === 'video' && !form.video?.trim()) {
      toast.error('Enter YouTube Shorts video link');
      return;
    }
    setLoading(true);
    try {
      const payload = {
        name: form.name.trim(),
        designation: form.designation.trim(),
        content: (form.content ?? '').toString().trim(),
        mediaType: form.mediaType,
        image: form.mediaType === 'image' ? form.image : '',
        video: form.mediaType === 'video' ? form.video.trim() : '',
        isActive: form.isActive,
        showOnHomePage: form.showOnHomePage,
        featured: form.featured,
        order: Number(form.order) || 0
      };
      await testimonialAPI.update(id, payload);
      toast.success('Testimonial updated');
      // Form reset removed to prevent "controlled to uncontrolled" warning and keep user on the same data
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : 'Update failed';
      toast.error(String(msg));
    } finally {
      setLoading(false);
    }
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
      <h2 className='text-2xl font-bold tracking-tight'>Edit Testimonial</h2>
      <p className='text-muted-foreground mb-6'>Update testimonial.</p>
      <Card className='w-full'>
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className='pb-24'>
            <FieldGroup>
              <Field>
                <FieldLabel>Main media</FieldLabel>
                <div className='flex gap-4'>
                  <label className='flex items-center gap-2'>
                    <input
                      type='radio'
                      name='mediaType'
                      checked={(form.mediaType || 'none') === 'image'}
                      onChange={() => setForm((f) => ({ ...f, mediaType: 'image', video: '' }))}
                    />
                    <span className='text-sm'>Image (upload)</span>
                  </label>
                  <label className='flex items-center gap-2'>
                    <input
                      type='radio'
                      name='mediaType'
                      checked={(form.mediaType || 'none') === 'video'}
                      onChange={() => setForm((f) => ({ ...f, mediaType: 'video', image: '' }))}
                    />
                    <span className='text-sm'>Video (YouTube Shorts link)</span>
                  </label>
                </div>
              </Field>
              {form.mediaType === 'image' && (
                <Field>
                  <FieldLabel>Testimonial Image</FieldLabel>
                  <ImageUpload
                    value={form.image}
                    onChange={(val: string) => setForm(f => ({ ...f, image: val, video: '', mediaType: 'image' }))}
                    placeholder="Image URL or upload"
                  />
                </Field>
              )}
              {form.mediaType === 'video' && (
                <Field>
                  <FieldLabel>YouTube Shorts video URL</FieldLabel>
                  <Input
                    value={form.video}
                    onChange={(e) => setForm((f) => ({ ...f, video: e.target.value }))}
                    placeholder='https://www.youtube.com/shorts/...'
                  />
                </Field>
              )}
              <Field>
                <FieldLabel>Active (show on public testimonials page)</FieldLabel>
                <label className='flex items-center gap-2'>
                  <input
                    type='checkbox'
                    checked={!!form.isActive}
                    onChange={(e) => setForm((f) => ({ ...f, isActive: e.target.checked }))}
                  />
                  <span className='text-sm'>Visible on site</span>
                </label>
              </Field>
              <Field>
                <FieldLabel>Show on home page</FieldLabel>
                <label className='flex items-center gap-2'>
                  <input
                    type='checkbox'
                    checked={!!form.showOnHomePage}
                    onChange={(e) => setForm((f) => ({ ...f, showOnHomePage: e.target.checked }))}
                  />
                  <span className='text-sm'>Show in Success Stories on homepage</span>
                </label>
              </Field>
              <Field>
                <FieldLabel>Featured</FieldLabel>
                <label className='flex items-center gap-2'>
                  <input
                    type='checkbox'
                    checked={!!form.featured}
                    onChange={(e) => setForm((f) => ({ ...f, featured: e.target.checked }))}
                  />
                  <span className='text-sm'>Featured testimonial for home page</span>
                </label>
              </Field>
              <Field>
                <FieldLabel>Order (lower = first)</FieldLabel>
                <Input
                  type='number'
                  value={form.order || 0}
                  onChange={(e) => setForm((f) => ({ ...f, order: e.target.value ? parseInt(e.target.value, 10) : 0 }))}
                  placeholder='0'
                  min={0}
                />
              </Field>
              <Field>
                <FieldLabel>Name *</FieldLabel>
                <Input
                  value={form.name || ''}
                  onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                  required
                  placeholder='Full name'
                />
              </Field>
              <Field>
                <FieldLabel>Designation</FieldLabel>
                <Input
                  value={form.designation || ''}
                  onChange={(e) => setForm((f) => ({ ...f, designation: e.target.value }))}
                  placeholder='Job title / designation'
                />
              </Field>
              <Field>
                <FieldLabel>Content *</FieldLabel>
                <Textarea
                  value={form.content || ''}
                  onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                  required
                  placeholder='Testimonial content'
                  rows={4}
                />
              </Field>
              <FormActionsBar>
                <Button type='button' variant='outline' onClick={() => router.push('/admin/testimonials')}>
                  Cancel
                </Button>
                <Button type='submit' disabled={loading}>
                  {loading ? 'Saving...' : 'Update'}
                </Button>
              </FormActionsBar>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
