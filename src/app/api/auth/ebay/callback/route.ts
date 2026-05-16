import { getRedirectUri } from '@/lib/ebay';
import { saveToken } from '@/lib/token';
import { redirect } from 'next/navigation';
import { NextRequest } from 'next/server';
import eBayApi from 'ebay-api';

export async function GET(request: NextRequest) {
  const code = request.nextUrl.searchParams.get('code');

  if (!code) {
    return redirect('/settings?error=no_code');
  }

  const ruName = getRedirectUri();
  if (!ruName) {
    return redirect('/settings?error=auth_config');
  }

  // Create a temporary client just for the token exchange.
  const client = new eBayApi({
    appId: process.env.EBAY_APP_ID!,
    certId: process.env.EBAY_CERT_ID!,
    sandbox: process.env.EBAY_SANDBOX !== 'false',
    siteId: 0,
  });

  try {
    const token = await client.OAuth2.getToken(code, ruName);

    if (!token.refresh_token) {
      return redirect('/settings?error=no_token');
    }

    await saveToken(token.refresh_token);

    return redirect('/settings?status=connected');
  } catch {
    return redirect('/settings?error=auth_failed');
  }
}
