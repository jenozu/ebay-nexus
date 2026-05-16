'use server';

import { getAuthenticatedEbay } from '@/lib/ebay';
import { revalidatePath } from 'next/cache';

export async function shipOrder(orderId: string, trackingNumber: string, carrier: string) {
  const client = await getAuthenticatedEbay();
  if (!client) throw new Error('Not connected to eBay. Please connect in Settings.');

  try {
    await client.sell.fulfillment.createShippingFulfillment(orderId, {
      lineItems: [{ lineItemId: orderId }],
      shippingCarrierCode: carrier,
      trackingNumber: trackingNumber,
    });

    revalidatePath('/orders');
    return { success: true };
  } catch {
    throw new Error('Failed to mark order as shipped. Please try again.');
  }
}
