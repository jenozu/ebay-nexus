'use server';

import { getAuthenticatedEbay } from '@/lib/ebay';
import { redirect } from 'next/navigation';

export async function testConnection() {
  const client = await getAuthenticatedEbay();

  if (!client) {
    redirect('/settings?test=not_connected');
  }

  // Fetch one order as a lightweight connectivity check.
  // Success means the token is valid and eBay API is reachable.
  let success = false;
  try {
    await client.sell.fulfillment.getOrders({ limit: 1 });
    success = true;
  } catch {
    // Token may be expired or API is unreachable.
  }

  redirect(`/settings?test=${success ? 'ok' : 'fail'}`);
}
