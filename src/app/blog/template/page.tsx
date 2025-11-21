'use client';

import { Card, CardContent } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Calendar, Clock, User, ArrowLeft, Share2, Heart, MessageCircle, TrendingUp } from 'lucide-react';
import Link from 'next/link';
import { createBlogPost } from '@/lib/blog';

export default function NewBlogPost() {
  const post = createBlogPost(
    "Your Post Title Here",
    "Your post excerpt goes here - make it compelling and under 150 characters.",
    "Finance", // or "SaaS" or "SaaS & Finance"
    "X min read"
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <Link href="/">
                <Button variant="ghost" size="sm" className="text-gray-600">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Back to Blog
                </Button>
              </Link>
              <div className="flex items-center space-x-2">
                <div className="w-6 h-6 bg-gradient-to-r from-emerald-500 to-teal-600 rounded-lg flex items-center justify-center">
                  <TrendingUp className="w-4 h-4 text-white" />
                </div>
                <span className="font-bold text-gray-900">SideStackers</span>
              </div>
            </div>
            <div className="flex items-center space-x-2">
              <Button variant="ghost" size="sm">
                <Share2 className="w-4 h-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Heart className="w-4 h-4" />
              </Button>
            </div>
          </div>
        </div>
      </header>

      {/* Article Content */}
      <article className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Article Header */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <Badge variant="outline" className="text-green-700 border-green-300">
              {post.category}
            </Badge>
            <div className="flex items-center text-sm text-gray-500">
              <Calendar className="w-4 h-4 mr-1" />
              {post.date}
            </div>
            <div className="flex items-center text-sm text-gray-500">
              <Clock className="w-4 h-4 mr-1" />
              {post.readTime}
            </div>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6 leading-tight">
            {post.title}
          </h1>
          <div className="flex items-center justify-center space-x-3">
            <div className="w-12 h-12 bg-gray-300 rounded-full flex items-center justify-center">
              <User className="w-6 h-6 text-gray-600" />
            </div>
            <div className="text-left">
              <p className="font-semibold text-gray-900">{post.author}</p>
              <p className="text-sm text-gray-600">Finance & SaaS Enthusiast</p>
            </div>
          </div>
        </div>

        {/* Featured Image */}
        <div className="mb-8">
          <div className="bg-gradient-to-br from-green-400 via-emerald-500 to-teal-600 h-64 rounded-lg flex items-center justify-center">
            <div className="text-white text-center">
              <TrendingUp className="w-16 h-16 mx-auto mb-4" />
              <p className="text-xl font-semibold">Your Featured Image Topic</p>
            </div>
          </div>
        </div>

        {/* Article Body */}
        <div className="prose prose-lg max-w-none">
          <div className="bg-white rounded-lg p-8 shadow-sm space-y-8">
            {/* Add your content sections here */}
            <section>
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Introduction</h2>
              <p className="text-gray-700 leading-relaxed">
                Your introduction goes here...
              </p>
            </section>

            {/* Add more sections as needed */}
          </div>
        </div>

        {/* Engagement Section */}
        <div className="mt-8 flex items-center justify-between border-t pt-6">
          <div className="flex items-center space-x-4">
            <Button variant="outline" size="sm">
              <Heart className="w-4 h-4 mr-2" />
              0 Likes
            </Button>
            <Button variant="outline" size="sm">
              <MessageCircle className="w-4 h-4 mr-2" />
              0 Comments
            </Button>
          </div>
          <Button variant="default" size="sm" className="bg-emerald-600 hover:bg-emerald-700">
            <Share2 className="w-4 h-4 mr-2" />
            Share Post
          </Button>
        </div>
      </article>

      {/* Related Posts */}
      <section className="container mx-auto px-4 py-8 max-w-4xl">
        <h3 className="text-2xl font-bold text-gray-900 mb-6">Related Posts</h3>
        <div className="grid md:grid-cols-2 gap-6">
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <div className="p-6">
              <Badge variant="outline" className="text-green-700 border-green-300 mb-3">
                Finance
              </Badge>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Related Post Title 1
              </h4>
              <p className="text-gray-600 text-sm mb-4">
                Related post excerpt goes here...
              </p>
              <Button variant="outline" size="sm">
                Read More
              </Button>
            </div>
          </Card>
          <Card className="hover:shadow-lg transition-shadow duration-300">
            <div className="p-6">
              <Badge variant="outline" className="text-blue-700 border-blue-300 mb-3">
                SaaS
              </Badge>
              <h4 className="text-lg font-semibold text-gray-900 mb-2">
                Related Post Title 2
              </h4>
              <p className="text-gray-600 text-sm mb-4">
                Related post excerpt goes here...
              </p>
              <Button variant="outline" size="sm">
                Read More
              </Button>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}