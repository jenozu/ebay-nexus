This MVP (Minimum Viable Product) focuses on the "First Mile": **Authentication** and **Order Management**. This is the foundation required before you can move into complex bulk uploading.

### 1. Project Setup

We will use **Next.js 15 (App Router)** and the **`hendt/ebay-api`** library.

```bash
npx create-next-app@latest ebay-nexus --typescript --tailwind --eslint
cd ebay-nexus
npm install ebay-api lucide-react prisma @prisma/client

```

---

### 2. The Core eBay Client (`lib/ebay.ts`)

This file initializes the SDK. In a real app, you would fetch the `refreshToken` from your database.

```typescript
import eBayApi from 'ebay-api';

export const ebay = new eBayApi({
  appId: process.env.EBAY_APP_ID!,
  certId: process.env.EBAY_CERT_ID!,
  sandbox: false, // Set to true for testing
  siteId: '0',    // eBay US
});

// Helper to scope your requests
export const SCOPES = [
  'https://api.ebay.com/oauth/api_scope/sell.fulfillment',
  'https://api.ebay.com/oauth/api_scope/sell.inventory',
  'https://api.ebay.com/oauth/api_scope/sell.feed'
];

```

---

### 3. The OAuth Flow (Server Actions)

Create an API route at `app/api/auth/ebay/route.ts` to handle the callback from eBay after you log in.

```typescript
// app/api/auth/ebay/callback/route.ts
import { ebay } from '@/lib/ebay';
import { redirect } from 'next/navigation';

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const code = searchParams.get('code');

  if (code) {
    // Exchange the temporary code for permanent tokens
    const token = await ebay.auth.getToken(code);
    
    // MVP: In a real app, SAVE token.refresh_token to your Database here!
    console.log('Refresh Token:', token.refresh_token);
    
    redirect('/dashboard?status=connected');
  }
  
  redirect('/dashboard?error=failed');
}

```

---

### 4. The Dashboard: Order Manager (`app/orders/page.tsx`)

This is where you fetch your live orders. This uses a **Server Component** for speed.

```tsx
import { ebay } from '@/lib/ebay';

async function getOrders() {
  // Use your stored refresh token here
  ebay.auth.setRefreshToken(process.env.MY_REFRESH_TOKEN!); 
  const response = await ebay.sell.fulfillment.getOrders({
    filter: 'orderfulfillmentstatus:{NOT_STARTED|IN_PROGRESS}',
  });
  return response.orders;
}

export default async function OrdersPage() {
  const orders = await getOrders();

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-6">Pending Orders ({orders.length})</h1>
      <div className="bg-white shadow rounded-lg overflow-hidden">
        <table className="min-w-full divide-y divide-gray-200">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Order ID</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Buyer</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Total</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {orders.map((order: any) => (
              <tr key={order.orderId}>
                <td className="px-6 py-4 text-sm font-medium">{order.orderId}</td>
                <td className="px-6 py-4 text-sm">{order.buyer.username}</td>
                <td className="px-6 py-4 text-sm">${order.totalFeeBasisAmount.value}</td>
                <td className="px-6 py-4 text-sm">
                  <span className="px-2 py-1 bg-yellow-100 text-yellow-800 rounded-full text-xs">
                    {order.orderFulfillmentStatus}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

```

---

### 5. Next Step: Bulk Uploading

Once your MVP shows orders, the "Bulk Upload" logic follows this pattern in a background job:

1. **Create Task:** `const task = await ebay.sell.feed.createTask({ feedType: 'LMS_ADD_FIXED_PRICE_ITEM' });`
2. **Upload File:** Use `ebay.sell.feed.uploadFile(task.taskId, filePath);`
3. **Poll:** Check `ebay.sell.feed.getTask(taskId)` until the status is `COMPLETED`.

### MVP Roadmap

* [ ] **Week 1:** Set up eBay Developer Portal, get Keys, and finish the OAuth Redirect.
* [ ] **Week 2:** Build the Order Table (fetching live data).
* [ ] **Week 3:** Add a "Ship Order" button that triggers the Fulfillment API.
* [ ] **Week 4:** Implement the first CSV-to-Feed upload.

**Would you like me to provide a basic CSV template and the C# or Node logic to map those columns to eBay's required JSON format?**