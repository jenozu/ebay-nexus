import { getAuthenticatedEbay } from '@/lib/ebay';

export const dynamic = 'force-dynamic';
import { Card } from '@/components/ui/card';
import Link from 'next/link';

async function getStats() {
  const client = await getAuthenticatedEbay();
  if (!client) return null;

  try {
    const orders = await client.sell.fulfillment.getOrders({ limit: 1 });
    return {
      pendingOrders: orders.total || 0,
      activeListings: 0,
      todaySales: 0,
    };
  } catch {
    return null;
  }
}

export default async function DashboardPage() {
  const stats = await getStats();

  if (!stats) {
    return (
      <div className="container mx-auto py-8">
        <h1 className="text-3xl font-bold mb-6">Dashboard</h1>
        <Card className="p-8 text-center">
          <p className="text-gray-600 mb-4">
            Connect your eBay account to see your dashboard.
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
      <h1 className="text-3xl font-bold mb-6">Dashboard</h1>

      <div className="grid grid-cols-3 gap-6">
        <Card className="p-6">
          <h3 className="text-gray-600 text-sm mb-2">Pending Orders</h3>
          <p className="text-4xl font-bold">{stats.pendingOrders}</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-gray-600 text-sm mb-2">Active Listings</h3>
          <p className="text-4xl font-bold">{stats.activeListings}</p>
        </Card>
        <Card className="p-6">
          <h3 className="text-gray-600 text-sm mb-2">Today&apos;s Sales</h3>
          <p className="text-4xl font-bold">${stats.todaySales}</p>
        </Card>
      </div>
    </div>
  );
}
