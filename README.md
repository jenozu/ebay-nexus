# eBay Nexus - eBay Management Dashboard

A production-ready eBay management tool built with Next.js 15, TypeScript, and the hendt/ebay-api library. Manage your eBay orders, fulfillment, and bulk listings efficiently.

## Features

- ✅ **OAuth 2.0 Authentication** - Secure eBay account connection
- ✅ **Order Management** - View and manage pending orders
- ✅ **Order Fulfillment** - Add tracking numbers and mark orders as shipped
- ✅ **Bulk Upload** - Upload CSV files to create multiple listings
- ✅ **Modern UI** - Built with Tailwind CSS and Shadcn UI
- ✅ **Type-Safe** - Full TypeScript support

## Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Shadcn UI
- **eBay SDK**: hendt/ebay-api
- **Table Library**: TanStack Table

## Prerequisites

- Node.js 18+ and npm
- eBay Developer Account with API credentials
- eBay Seller Account

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Get eBay API Credentials

1. Visit the [eBay Developer Portal](https://developer.ebay.com/)
2. Create a new application (or use an existing one)
3. Note down your:
   - **App ID** (Client ID)
   - **Cert ID** (Client Secret)
4. Configure your RuName (Redirect URI) in the eBay Developer Portal. eBay requires **HTTPS**; see [docs/https-via-ubuntu-vps.md](docs/https-via-ubuntu-vps.md) for using your Ubuntu VPS.

### 3. Configure Environment Variables

Create a `.env.local` file in the project root:

```env
# eBay API Credentials
EBAY_APP_ID=your_app_id_here
EBAY_CERT_ID=your_cert_id_here
EBAY_REDIRECT_URI=http://localhost:3000/api/auth/ebay/callback

# OAuth Token (obtain through initial auth flow)
EBAY_REFRESH_TOKEN=

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 4. Initial OAuth Flow

1. Start the development server:
```bash
npm run dev
```

2. Navigate to `http://localhost:3000/login`

3. Click "Connect to eBay" and authorize the application

4. After authorization, check your console/terminal for the refresh token output

5. Copy the refresh token and add it to your `.env.local` file:
```env
EBAY_REFRESH_TOKEN=v^1.1#i^1#...your_token_here
```

6. Restart the development server for the token to take effect

### 5. HTTPS for OAuth (eBay requirement)

eBay requires **HTTPS** for your OAuth redirect URL. `http://localhost` will not work.

To use your **Ubuntu VPS** instead of ngrok:

- **Option A:** Deploy the app on the VPS (Node + PM2), put nginx + Let's Encrypt in front.
- **Option B:** Run the app locally, SSH reverse-tunnel to the VPS, then nginx + Let's Encrypt on the VPS.

See **[docs/https-via-ubuntu-vps.md](docs/https-via-ubuntu-vps.md)** for step-by-step setup (DNS, nginx, certbot, `EBAY_REDIRECT_URI`).

## Running the Application

### Development

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Production Build

```bash
npm run build
npm start
```

## Project Structure

```
ebay-nexus/
├── src/
│   ├── app/
│   │   ├── (auth)/
│   │   │   └── login/           # OAuth login page
│   │   ├── actions/             # Server actions
│   │   │   ├── orders.ts        # Order fulfillment actions
│   │   │   └── bulk.ts          # Bulk upload actions
│   │   ├── api/
│   │   │   └── auth/ebay/
│   │   │       └── callback/    # OAuth callback handler
│   │   ├── dashboard/           # Main dashboard
│   │   ├── orders/              # Order management
│   │   ├── bulk/                # Bulk upload center
│   │   ├── settings/            # Settings page
│   │   └── layout.tsx           # Root layout with navigation
│   ├── components/
│   │   ├── ui/                  # Shadcn UI components
│   │   ├── orders-table.tsx     # Orders data table
│   │   ├── ship-order-dialog.tsx # Shipping dialog
│   │   ├── upload-zone.tsx      # CSV upload component
│   │   └── task-monitor.tsx     # Bulk task monitor
│   └── lib/
│       ├── ebay.ts              # eBay SDK configuration
│       └── utils.ts             # Utility functions
├── .env.local                   # Environment variables (create this)
└── package.json
```

## Usage Guide

### Managing Orders

1. Navigate to **Orders** from the sidebar
2. View all pending orders in the table
3. Click the **Ship** button on any order
4. Enter the carrier name and tracking number
5. Click **Mark as Shipped** to update the order in eBay

### Bulk Listing Upload

1. Navigate to **Bulk Upload** from the sidebar
2. Click **Select CSV File** and choose your CSV file
3. Click **Upload & Process** to start the upload
4. Monitor the task status in the Task Monitor section

**CSV Format**: Your CSV should match eBay's Feed API requirements for the `LMS_ADD_FIXED_PRICE_ITEM` feed type. Refer to [eBay's Feed API documentation](https://developer.ebay.com/api-docs/sell/feed/overview.html) for the exact format.

### Dashboard

The dashboard displays:
- **Pending Orders**: Total number of orders awaiting fulfillment
- **Active Listings**: Number of active items (requires inventory API integration)
- **Today's Sales**: Sales metrics (requires analytics integration)

## API Scopes

The application requests the following OAuth scopes:
- `https://api.ebay.com/oauth/api_scope/sell.fulfillment` - Order management
- `https://api.ebay.com/oauth/api_scope/sell.inventory` - Inventory management
- `https://api.ebay.com/oauth/api_scope/sell.feed` - Bulk operations

## Security Notes

⚠️ **Important Security Considerations**:

1. **Never commit `.env.local`** - It's included in `.gitignore` by default
2. **Token Storage**: This MVP stores the refresh token in environment variables. For production:
   - Use a database with encryption
   - Implement proper session management
   - Add token rotation
3. **Rate Limiting**: eBay has strict API rate limits. Consider implementing:
   - Request queuing
   - Exponential backoff
   - Caching strategies

## Future Enhancements

- [ ] Database integration with Prisma
- [ ] Token encryption and secure storage
- [ ] Background job queue (BullMQ/Redis)
- [ ] Real-time task monitoring with polling
- [ ] Inventory management features
- [ ] Analytics and reporting
- [ ] Bulk order processing
- [ ] CSV template generator
- [ ] Error handling with toast notifications

## Troubleshooting

### "Missing App ID" Error
- Ensure `EBAY_APP_ID` is set in `.env.local`
- Restart the development server after adding environment variables

### OAuth Fails
- Verify your RU Name (Redirect URI) is correctly configured in eBay Developer Portal
- Ensure the redirect URI in `.env.local` matches exactly
- Check that your App ID and Cert ID are correct

### Build Warnings
- The multiple lockfiles warning can be ignored or fixed by removing unnecessary lockfiles
- Add `outputFileTracingRoot` to `next.config.ts` if needed

## License

MIT

## Support

For eBay API documentation, visit: https://developer.ebay.com/

For Next.js documentation, visit: https://nextjs.org/docs
