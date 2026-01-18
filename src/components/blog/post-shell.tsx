import type { ReactNode } from 'react';
import Link from 'next/link';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { ArrowLeft, Calendar, Clock } from 'lucide-react';

interface PostShellProps {
  title: string;
  description: string;
  category: string;
  readTime: string;
  updatedAt: string;
  children: ReactNode;
}

const formatDate = (value: string) => {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) {
    return value;
  }
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export function PostShell({
  title,
  description,
  category,
  readTime,
  updatedAt,
  children,
}: PostShellProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-100">
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/blog">
                <Button variant="ghost" size="sm" className="text-gray-600">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Blog
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <span className="text-xs font-bold text-white">S</span>
                </div>
                <span className="font-bold text-gray-900">SideStackers</span>
              </div>
            </div>
            <div className="hidden md:flex items-center gap-2 text-xs text-gray-500">
              <span className="inline-flex items-center gap-1">
                <Calendar className="w-3 h-3" />
                Updated {formatDate(updatedAt)}
              </span>
              <span className="inline-flex items-center gap-1">
                <Clock className="w-3 h-3" />
                {readTime}
              </span>
            </div>
          </div>
        </div>
      </header>

      <div className="container mx-auto px-4 py-10 max-w-5xl space-y-12">
        <section className="relative overflow-hidden rounded-3xl border border-slate-200/70 bg-white/80 p-8 md:p-12 shadow-sm">
          <div className="absolute -top-24 right-0 h-48 w-48 rounded-full bg-emerald-200/40 blur-3xl" />
          <div className="absolute -bottom-24 left-0 h-48 w-48 rounded-full bg-sky-200/40 blur-3xl" />
          <div className="relative z-10 space-y-6">
            <div className="flex flex-wrap items-center gap-2">
              <Badge className="bg-emerald-100 text-emerald-700">{category}</Badge>
              <Badge className="bg-slate-100 text-slate-700">Updated {formatDate(updatedAt)}</Badge>
              <Badge className="bg-blue-100 text-blue-700">{readTime}</Badge>
            </div>
            <h1 className="text-4xl md:text-6xl font-bold text-gray-900 leading-tight">
              {title}
            </h1>
            <p className="text-lg md:text-xl text-gray-600 max-w-3xl">
              {description}
            </p>
          </div>
        </section>

        <div className="space-y-10">{children}</div>
      </div>
    </div>
  );
}
