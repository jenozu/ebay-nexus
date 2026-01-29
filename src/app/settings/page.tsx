import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

export default function SettingsPage() {
  // In a real app, check if token exists
  const isConnected = !!process.env.EBAY_REFRESH_TOKEN;

  return (
    <div className="container mx-auto py-8">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>
      
      <div className="space-y-6">
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">eBay Connection</h2>
          <div className="flex items-center justify-between">
            <div>
              <p className="font-medium">Connection Status</p>
              <p className="text-sm text-gray-600">
                {isConnected ? 'Connected to eBay' : 'Not connected'}
              </p>
            </div>
            <Badge variant={isConnected ? "default" : "secondary"}>
              {isConnected ? 'Connected' : 'Disconnected'}
            </Badge>
          </div>
          <div className="mt-4">
            <a href="/login">
              <Button variant="outline">
                {isConnected ? 'Reconnect' : 'Connect to eBay'}
              </Button>
            </a>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">API Configuration</h2>
          <div className="space-y-3">
            <div>
              <p className="text-sm font-medium text-gray-600">App ID</p>
              <p className="text-sm font-mono">{process.env.EBAY_APP_ID || 'Not configured'}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Environment</p>
              <p className="text-sm">Production</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-600">Redirect URI</p>
              <p className="text-sm">{process.env.EBAY_REDIRECT_URI || 'Not configured'}</p>
            </div>
          </div>
        </Card>

        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Quick Setup Guide</h2>
          <div className="prose prose-sm max-w-none">
            <ol className="space-y-2">
              <li>Obtain your eBay API credentials from the <a href="https://developer.ebay.com/" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:underline">eBay Developer Portal</a></li>
              <li>Add your <code className="bg-gray-100 px-1 py-0.5 rounded">EBAY_APP_ID</code> and <code className="bg-gray-100 px-1 py-0.5 rounded">EBAY_CERT_ID</code> to <code className="bg-gray-100 px-1 py-0.5 rounded">.env.local</code></li>
              <li>Click &quot;Connect to eBay&quot; to authorize the application</li>
              <li>Copy the refresh token from the console and add it to <code className="bg-gray-100 px-1 py-0.5 rounded">.env.local</code></li>
              <li>Restart the development server for changes to take effect</li>
            </ol>
          </div>
        </Card>
      </div>
    </div>
  );
}
