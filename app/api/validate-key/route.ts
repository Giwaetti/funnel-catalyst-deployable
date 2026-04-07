import { NextRequest, NextResponse } from 'next/server';

export async function POST(request: NextRequest) {
  const body = await request.json().catch(() => ({}));
  const value = String(body?.value || '');
  return NextResponse.json({
    ok: value.trim().length > 5,
    message: value.trim().length > 5 ? 'Key format accepted for starter validation.' : 'Value too short.',
  });
}
