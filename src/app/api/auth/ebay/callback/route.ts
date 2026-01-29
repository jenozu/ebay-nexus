import { ebay, getRedirectUri } from '@/lib/ebay';
import { redirect } from 'next/navigation';
import { NextRequest } from 'next/server';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const code = searchParams.get('code');
  
  if (!code) {
    return redirect('/login?error=no_code');
  }

  const redirectUri = getRedirectUri();
  if (!redirectUri) {
    console.error('EBAY_REDIRECT_URI is not set');
    return redirect('/login?error=auth_config');
  }

  try {
    // Exchange code for token; redirect_uri must match the one used in auth URL
    const token = await ebay.OAuth2.getToken(code, redirectUri);
    
    // Log token for manual addition to .env
    console.log('=================================');
    console.log('EBAY REFRESH TOKEN (Add to .env.local):');
    console.log(token.refresh_token);
    console.log('=================================');
    
    // In production, you would save this to a database
    // For MVP, manually add to .env.local
    
    redirect('/dashboard?status=connected');
  } catch (error) {
    console.error('OAuth error:', error);
    redirect('/login?error=auth_failed');
  }
}
