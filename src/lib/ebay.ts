import eBayApi from 'ebay-api';
import { getStoredToken } from './token';

export const SCOPES = [
  'https://api.ebay.com/oauth/api_scope',
  'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
  'https://api.ebay.com/oauth/api_scope/sell.inventory',
];

function createEbayClient() {
  return new eBayApi({
    appId: process.env.EBAY_APP_ID!,
    certId: process.env.EBAY_CERT_ID!,
    sandbox: process.env.EBAY_SANDBOX !== 'false',
    siteId: 0,
  });
}

// Used only to generate the eBay login URL — no token needed.
export function getAuthUrl(): string {
  const ruName = process.env.EBAY_REDIRECT_URI;
  if (!ruName) return '/settings?error=auth_config';
  try {
    const url = createEbayClient().OAuth2.generateAuthUrl(ruName, SCOPES, 'ebay-nexus-auth');
    return `${url}&prompt=login`;
  } catch {
    return '/settings?error=auth_config';
  }
}

// Returns an eBay client with your stored token loaded, or null if not connected yet.
// Each call gets a fresh client instance to avoid shared state between requests.
export async function getAuthenticatedEbay(): Promise<eBayApi | null> {
  const refreshToken = await getStoredToken();
  if (!refreshToken) return null;

  const client = createEbayClient();
  try {
    client.OAuth2.setCredentials(refreshToken);
    return client;
  } catch {
    return null;
  }
}

// The RuName registered in the eBay Developer Portal (used during token exchange).
export function getRedirectUri(): string {
  return process.env.EBAY_REDIRECT_URI ?? '';
}
