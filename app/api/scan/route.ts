import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    ok: true,
    message: 'Scan route stub is live. Replace with your YouTube discovery + scoring pipeline.',
  });
}
