'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { blogAPI } from '@/lib/api-client';
import { BlogForm } from '@/components/blogs/BlogForm';
import { toast } from 'sonner';

export default function NewBlogPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (data: any) => {
    try {
      setLoading(true);
      await blogAPI.create(data);
      toast.success('Blog created');
      // router.push('/admin/blogs');
    } catch (err: unknown) {
      const msg =
        err && typeof err === 'object' && 'response' in err
          ? (err as { response?: { data?: { message?: string } } }).response?.data?.message
          : 'Create failed';
      toast.error(String(msg));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex flex-col gap-4 w-full">
      <div>
        <h2 className="text-2xl font-bold tracking-tight">New Blog</h2>
        <p className="text-muted-foreground">Create a new blog post.</p>
      </div>
      <div className="w-full">
        <BlogForm onSubmit={handleSubmit} isLoading={loading} />
      </div>
    </div>
  );
}
