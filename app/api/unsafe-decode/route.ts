import { NextRequest, NextResponse } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const param = searchParams.get('param');

  if (!param) {
    return NextResponse.json({ error: 'Missing param' }, { status: 400 });
  }

  // UNSAFE: decodeURIComponent without try-catch
  // This will crash on malformed URI sequences
  const decoded = decodeURIComponent(param);

  return NextResponse.json({
    original: param,
    decoded: decoded
  });
}
