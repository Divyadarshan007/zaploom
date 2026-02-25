'use client';

import { useEffect, useState } from 'react';
import { blogAPI, testimonialAPI, pageAPI } from '@/lib/api-client';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { FileText, Users, FileStack } from 'lucide-react';

interface Stats {
  totalBlogs: number;
  publishedBlogs: number;
  testimonials: number;
  pages: number;
}

export default function DashboardPage() {
  const [stats, setStats] = useState<Stats | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchStats = async () => {
      try {
        setLoading(true);
        const [blogsRes, testimonialsRes, pagesRes] = await Promise.all([
          blogAPI.getAll(),
          testimonialAPI.getAll(),
          pageAPI.getAll(),
        ]);
        const blogs = blogsRes.data?.blogs ?? blogsRes.data ?? [];
        const testimonials = testimonialsRes.data?.testimonials ?? testimonialsRes.data ?? [];
        const pages = pagesRes.data?.pages ?? pagesRes.data ?? [];
        const blogArr = Array.isArray(blogs) ? blogs : [];
        const testimonialArr = Array.isArray(testimonials) ? testimonials : [];
        const pageArr = Array.isArray(pages) ? pages : [];
        setStats({
          totalBlogs: blogArr.length,
          publishedBlogs: blogArr.filter((b: { status?: string }) => b.status === 'published').length,
          testimonials: testimonialArr.length,
          pages: pageArr.length,
        });
      } catch (e) {
        console.error('Failed to fetch stats', e);
      } finally {
        setLoading(false);
      }
    };
    fetchStats();
  }, []);

  const cards = [
    {
      title: 'Blogs',
      value: stats?.totalBlogs ?? 0,
      desc: `${stats?.publishedBlogs ?? 0} published`,
      icon: FileText,
    },
    {
      title: 'Testimonials',
      value: stats?.testimonials ?? 0,
      desc: 'Total',
      icon: Users,
    },
    {
      title: 'Pages',
      value: stats?.pages ?? 0,
      desc: 'Total',
      icon: FileStack,
    },
  ];

  return (
    <div>
      <h2 className="text-2xl font-bold tracking-tight">Dashboard</h2>
      <p className="text-muted-foreground">Overview of your CMS content</p>
      <div className="mt-6 grid gap-4 md:grid-cols-3">
        {loading ? (
          cards.map((c) => (
            <Card key={c.title}>
              <CardHeader>
                <CardTitle className="text-sm font-medium">{c.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="h-8 w-16 animate-pulse rounded bg-muted" />
                <CardDescription className="mt-2">—</CardDescription>
              </CardContent>
            </Card>
          ))
        ) : (
          cards.map((c) => {
            const Icon = c.icon;
            return (
              <Card key={c.title}>
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <CardTitle className="text-sm font-medium">{c.title}</CardTitle>
                  <Icon className="h-4 w-4 text-muted-foreground" />
                </CardHeader>
                <CardContent>
                  <div className="text-2xl font-bold">{c.value}</div>
                  <CardDescription>{c.desc}</CardDescription>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );
}
