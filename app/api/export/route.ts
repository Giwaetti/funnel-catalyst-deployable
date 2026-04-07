import { NextResponse } from 'next/server';

export async function GET() {
  return NextResponse.json({
    ok: true,
    message: 'Export route stub is live. Replace with your server-side JSON or CSV export logic.',
  });
}
