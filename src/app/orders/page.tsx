import { getAuthenticatedEbay } from '@/lib/ebay';

export const dynamic = 'force-dynamic';
import { OrdersTable } from '@/components/orders-table';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

async function getOrders() {
  const client = await getAuthenticatedEbay();
  if (!client) return null;

  try {
    const response = await client.sell.fulfillment.getOrders({
      filter: 'orderfulfillmentstatus:{NOT_STARTED|IN_PROGRESS}',
      limit: 50,
    });
    return response.orders || [];
  } catch {
    return null;
  }
}

export default async function OrdersPage() {
  const orders = await getOrders();

  if (orders === null) {
    return (
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Order Management</h1>
        <Card className="p-8 text-center">
          <p className="text-gray-600 mb-4">
            Connect your eBay account to view your orders.
          </p>
          <Link
            href="/settings"
            className="inline-block bg-primary text-primary-foreground px-4 py-2 rounded hover:opacity-90 transition"
          >
            Go to Settings
          </Link>
        </Card>
      </div>
    );
  }

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Order Management</h1>
        <p className="text-gray-600">{orders.length} pending orders</p>
      </div>

      <OrdersTable orders={orders} />
    </div>
  );
}
