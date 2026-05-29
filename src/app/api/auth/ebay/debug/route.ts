import { NextResponse } from 'next/server';
import { getAuthUrl } from '@/lib/ebay';

export async function GET() {
  const authUrl = getAuthUrl();
  return NextResponse.json({
    authUrl,
    ruName: process.env.EBAY_REDIRECT_URI ?? '(not set)',
    sandbox: process.env.EBAY_SANDBOX ?? '(not set)',
    callbackShouldBe: 'https://ebay-nexus.vercel.app/api/auth/ebay/callback',
  });
}
