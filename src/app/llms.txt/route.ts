import { getPublishedPosts } from '@/lib/blog';

export const dynamic = 'force-static';

export async function GET() {
    const baseUrl = 'https://www.sidestackers.com';

    const content = `# SideStackers
Title: SideStackers
URL: ${baseUrl}
Description: SideStackers provides free tools and practical guides to help freelancers and side hustlers build multiple income streams.

## Audience
- Freelancers
- Side hustlers
- Solo founders

## Core topics
- Freelance pricing and rate setting
- Platform comparisons (Upwork, Fiverr, Freelancer)
- Income tracking and diversification
- Newsletter platforms and growth tools

## Key pages
- ${baseUrl}/
- ${baseUrl}/tools
- ${baseUrl}/blog
- ${baseUrl}/freelance-rate-calculator
- ${baseUrl}/income-tracker-calculator

## Blog Posts
${getPublishedPosts().map(post => `- [${post.title}](${baseUrl}/blog/${post.slug})`).join('\n')}

## Sitemaps
- ${baseUrl}/sitemap.xml

## Policies
- ${baseUrl}/privacy-policy
- ${baseUrl}/terms-of-service
`;

    return new Response(content, {
        headers: {
            'Content-Type': 'text/plain; charset=utf-8',
        },
    });
}
