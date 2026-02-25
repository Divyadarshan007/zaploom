'use client';

import { useState, useEffect } from 'react';
import { useRouter, useParams } from 'next/navigation';
import { blogAPI } from '@/lib/api-client';
import { BlogForm } from '@/components/blogs/BlogForm';
import { Skeleton } from '@/components/ui/skeleton';
import { toast } from 'sonner';

export default function EditBlogPage() {
  const router = useRouter();
  const params = useParams();
  const id = params?.id as string;
  const [blog, setBlog] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(true);

  useEffect(() => {
    if (!id) return;
    blogAPI
      .getById(id)
      .then((res) => {
        const b = res.data?.blog ?? res.data;
        if (b) setBlog(b);
      })
      .catch(() => toast.error('Failed to load blog'))
      .finally(() => setFetching(false));
  }, [id]);

  const handleSubmit = async (data: any) => {
    try {
      setLoading(true);
      await blogAPI.update(id, data);
      toast.success('Blog updated');
      // router.push('/admin/blogs');
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : 'Update failed';
      toast.error(String(msg));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  if (fetching) {
    return (
      <div className="flex flex-col gap-4 w-full">
        <Skeleton className="h-8 w-48 mb-2" />
        <Skeleton className="h-4 w-64" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  if (!blog) {
    return null;
  }

  return (
    <div className="flex flex-col gap-4 w-full">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">Edit Blog</h2>
        <p className="text-muted-foreground">Update blog post.</p>
      </div>
      <div className="w-full">
        <BlogForm initialData={blog} onSubmit={handleSubmit} isLoading={loading} />
      </div>
    </div>
  );
}
