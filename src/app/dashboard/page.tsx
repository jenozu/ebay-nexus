import { ebay, initializeToken } from '@/lib/ebay';
import { Card } from '@/components/ui/card';

async function getStats() {
  initializeToken();
  
  try {
    const orders = await ebay.sell.fulfillment.getOrders({ limit: 1 });
    // Add more API calls for stats
    
    return {
      pendingOrders: orders.total || 0,
      activeListings: 0, // Fetch from inventory API
      todaySales: 0,
    };
  } catch {
    return { pendingOrders: 0, activeListings: 0, todaySales: 0 };
  }
}

export default async function DashboardPage() {
  const stats = await getStats();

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

      <div className="mt-8">
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Getting Started</h2>
          <div className="space-y-3">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">1</div>
              <div>
                <h3 className="font-semibold">Connect your eBay account</h3>
                <p className="text-sm text-gray-600">Visit the login page and authorize access to your eBay seller account.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">2</div>
              <div>
                <h3 className="font-semibold">Manage your orders</h3>
                <p className="text-sm text-gray-600">View pending orders and add tracking information to mark them as shipped.</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-bold">3</div>
              <div>
                <h3 className="font-semibold">Bulk upload listings</h3>
                <p className="text-sm text-gray-600">Upload CSV files to create multiple listings at once using the Bulk Upload Center.</p>
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
