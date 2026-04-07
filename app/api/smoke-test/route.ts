import { NextResponse } from 'next/server';
import { hasEnv } from '@/lib/env';

export async function GET() {
  const required = [
    'YOUTUBE_API_KEY',
    'OPENAI_API_KEY',
    'NEXT_PUBLIC_SUPABASE_URL',
    'NEXT_PUBLIC_SUPABASE_ANON_KEY',
  ];

  const missing = required.filter((key) => !hasEnv(key));

  if (missing.length > 0) {
    return NextResponse.json({ ok: false, missing }, { status: 400 });
  }

  return NextResponse.json({ ok: true, message: 'Basic environment smoke test passed.' });
}
