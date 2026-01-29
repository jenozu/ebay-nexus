'use server'
import { ebay, initializeToken } from '@/lib/ebay';
import { revalidatePath } from 'next/cache';

export async function shipOrder(orderId: string, trackingNumber: string, carrier: string) {
  initializeToken();
  
  try {
    await ebay.sell.fulfillment.createShippingFulfillment(orderId, {
      lineItems: [{ lineItemId: orderId }],
      shippingCarrierCode: carrier,
      trackingNumber: trackingNumber,
    });
    
    revalidatePath('/orders');
    return { success: true };
  } catch (error) {
    console.error('Fulfillment error:', error);
    throw new Error('Failed to mark order as shipped');
  }
}
