import { getAuthUrl } from '@/lib/ebay';

export const dynamic = 'force-dynamic';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';

export default function LoginPage() {
  const authUrl = getAuthUrl();

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-50">
      <Card className="p-8 max-w-md">
        <h1 className="text-3xl font-bold mb-4">eBay Nexus</h1>
        <p className="text-gray-600 mb-6">
          Connect your eBay account to manage orders and listings.
        </p>
        <a href={authUrl}>
          <Button className="w-full" size="lg">
            Connect to eBay
          </Button>
        </a>
      </Card>
    </div>
  );
}
