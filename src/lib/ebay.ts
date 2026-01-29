import eBayApi from 'ebay-api';

export const ebay = new eBayApi({
  appId: process.env.EBAY_APP_ID!,
  certId: process.env.EBAY_CERT_ID!,
  sandbox: process.env.EBAY_SANDBOX !== 'false', // Use Sandbox for testing; set EBAY_SANDBOX=false for Production
  siteId: '0',    // eBay US
});

export const SCOPES = [
  'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
  'https://api.ebay.com/oauth/api_scope/sell.inventory',
  'https://api.ebay.com/oauth/api_scope/sell.feed',
];

// Helper to set token from environment
export function initializeToken() {
  const refreshToken = process.env.EBAY_REFRESH_TOKEN;
  if (refreshToken) {
    try {
      ebay.OAuth2.setCredentials(refreshToken);
    } catch (error) {
      console.error('Failed to set credentials:', error);
    }
  }
}

// Helper to generate auth URL (ruName = redirect URI, must be HTTPS for eBay)
export function getAuthUrl() {
  const redirectUri = process.env.EBAY_REDIRECT_URI;
  if (!redirectUri) {
    console.error('EBAY_REDIRECT_URI is not set');
    return '/dashboard?error=auth_config';
  }
  try {
    return ebay.OAuth2.generateAuthUrl(redirectUri, SCOPES, 'ebay-nexus-auth');
  } catch (error) {
    console.error('Failed to generate auth URL:', error);
    return '/dashboard?error=auth_config';
  }
}

// Redirect URI (ruName) for token exchange — must match auth URL
export function getRedirectUri() {
  return process.env.EBAY_REDIRECT_URI ?? '';
}
