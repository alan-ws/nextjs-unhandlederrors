import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  // UNSAFE: Attempting to decode the entire pathname
  // This will crash the server on malformed URIs
  // Uncomment the line below to enable middleware crash on ALL malformed requests

  // const decodedPath = decodeURIComponent(request.nextUrl.pathname);
  // console.log('Decoded path:', decodedPath);

  return NextResponse.next();
}

export const config = {
  matcher: [
    /*
     * Match all request paths except for the ones starting with:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     */
    '/((?!_next/static|_next/image|favicon.ico).*)',
  ],
};
