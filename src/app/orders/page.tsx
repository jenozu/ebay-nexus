import { ebay, initializeToken } from '@/lib/ebay';
import { OrdersTable } from '@/components/orders-table';

async function getOrders() {
  initializeToken();
  
  try {
    const response = await ebay.sell.fulfillment.getOrders({
      filter: 'orderfulfillmentstatus:{NOT_STARTED|IN_PROGRESS}',
      limit: 50,
    });
    
    return response.orders || [];
  } catch (error) {
    console.error('Failed to fetch orders:', error);
    return [];
  }
}

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div className="container mx-auto py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold">Order Management</h1>
        <p className="text-gray-600">
          {orders.length} pending orders
        </p>
      </div>
      
      <OrdersTable orders={orders} />
    </div>
  );
}
