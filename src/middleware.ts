import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

// Blog guides are permanently offline pending a rebuild. Every /blog path (posts,
// listing, and the dynamically generated Open Graph image routes) plus the legacy
// /freelance-work-from-home entry returns 410 Gone so search engines de-index them
// deliberately rather than treating them as temporary 404s.
const gonePaths = (pathname: string): boolean =>
    pathname === '/blog' ||
    pathname.startsWith('/blog/') ||
    pathname === '/freelance-work-from-home';

const goneBody = `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta name="robots" content="noindex">
<title>This guide has been removed</title>
<style>
  body { font-family: ui-sans-serif, system-ui, -apple-system, "Segoe UI", Roboto, Helvetica, Arial, sans-serif;
         color: #0f172a; background: #f8fafc; max-width: 34rem; margin: 15vh auto; padding: 0 1.5rem; line-height: 1.6; }
  h1 { font-size: 1.5rem; margin-bottom: .5rem; }
  p { color: #475569; }
  a { color: #059669; font-weight: 600; text-decoration: none; }
  a:hover { text-decoration: underline; }
</style>
</head>
<body>
  <h1>This guide has been removed</h1>
  <p>We&rsquo;ve taken our guides down while we rebuild them. Our free tools are still here.</p>
  <p><a href="/tools">Free tools</a> &middot; <a href="/">Home</a></p>
</body>
</html>`;

export function middleware(request: NextRequest) {
    const host = request.headers.get('host') || '';

    // 301 redirect non-www → www (canonical) — runs first so the 410 is served on
    // the canonical www host.
    if (host === 'sidestackers.com') {
        const url = request.nextUrl.clone();
        url.host = 'www.sidestackers.com';
        url.protocol = 'https';
        return NextResponse.redirect(url, 301);
    }

    if (gonePaths(request.nextUrl.pathname)) {
        return new NextResponse(goneBody, {
            status: 410,
            headers: { 'content-type': 'text/html; charset=utf-8' },
        });
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        /*
         * Match all request paths except:
         * - _next/static (static files)
         * - _next/image (image optimization)
         * - favicon.ico
         * - public folder files
         */
        '/((?!_next/static|_next/image|favicon\\.ico|.*\\.(?:svg|png|jpg|jpeg|gif|webp|ico|css|js)).*)',
    ],
};
