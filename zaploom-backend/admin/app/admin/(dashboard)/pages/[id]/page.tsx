'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { pageAPI } from '@/lib/api-client';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Field, FieldGroup, FieldLabel } from '@/components/ui/field';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

export default function EditPagePage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);
  const [form, setForm] = useState({
    title: '',
    content: '',
    status: 'draft',
  });

  useEffect(() => {
    if (!id) return;
    pageAPI
      .getById(id)
      .then((res) => {
        const p = res.data?.page;
        if (p) {
          setForm({
            title: p.title ?? '',
            content: p.content ?? '',
            status: p.status ?? 'draft',
          });
        }
      })
      .catch(() => toast.error('Failed to load page'))
      .finally(() => setFetching(false));
  }, [id]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await pageAPI.update(id, form);
      toast.success('Page updated');
      setForm({
        title: '',
        content: '',
        status: 'draft',
      });
      // router.push('/admin/pages');
    } catch (err: unknown) {
      const msg = err && typeof err === 'object' && 'response' in err
        ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
        : 'Update failed';
      toast.error(String(msg));
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div>
        <Skeleton className="h-8 w-48 mb-4" />
        <Skeleton className="h-64 w-full" />
      </div>
    );
  }

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight">Edit Page</h2>
      <p className="text-muted-foreground mb-6">Update page.</p>
      <Card className="max-w-2xl">
        <CardHeader>
          <CardTitle>Page details</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit}>
            <FieldGroup>
              <Field>
                <FieldLabel>Title</FieldLabel>
                <Input
                  value={form.title}
                  onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                  required
                  placeholder="Page title"
                />
              </Field>
              <Field>
                <FieldLabel>Content</FieldLabel>
                <Textarea
                  value={form.content}
                  onChange={(e) => setForm((f) => ({ ...f, content: e.target.value }))}
                  required
                  placeholder="Page content"
                  rows={10}
                />
              </Field>
              <Field>
                <FieldLabel>Status</FieldLabel>
                <select
                  className="flex h-9 w-full rounded-md border border-input bg-transparent px-3 py-1 text-sm"
                  value={form.status}
                  onChange={(e) => setForm((f) => ({ ...f, status: e.target.value }))}
                >
                  <option value="draft">Draft</option>
                  <option value="published">Published</option>
                </select>
              </Field>
              <div className="flex gap-2">
                <Button type="submit" disabled={loading}>
                  {loading ? 'Saving...' : 'Update'}
                </Button>
                <Button type="button" variant="outline" onClick={() => router.push('/admin/pages')}>
                  Cancel
                </Button>
              </div>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  );
}
