import { isConnected } from '@/lib/token';

export const dynamic = 'force-dynamic';
import { getAuthUrl } from '@/lib/ebay';
import { testConnection } from '@/app/actions/test-connection';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';

type SearchParams = Promise<{ status?: string; test?: string; error?: string }>;

export default async function SettingsPage(props: { searchParams: SearchParams }) {
  const searchParams = await props.searchParams;
  const connected = await isConnected();
  const authUrl = getAuthUrl();

  const statusMessage = getStatusMessage(searchParams);
  const testMessage = getTestMessage(searchParams.test);

  return (
    <div className="container mx-auto py-8 max-w-2xl">
      <h1 className="text-3xl font-bold mb-6">Settings</h1>

      <div className="space-y-6">

        {/* Connection status */}
        <Card className="p-6">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold">eBay Connection</h2>
            <Badge variant={connected ? 'default' : 'secondary'}>
              {connected ? 'Connected' : 'Not connected'}
            </Badge>
          </div>

          {statusMessage && (
            <p className={`text-sm mb-4 ${statusMessage.ok ? 'text-green-600' : 'text-red-600'}`}>
              {statusMessage.text}
            </p>
          )}

          <p className="text-sm text-gray-600 mb-4">
            {connected
              ? 'Your eBay account is connected. The token is stored securely in the database.'
              : 'Connect your eBay account to start managing orders and listings.'}
          </p>

          <div className="flex gap-3 flex-wrap">
            <a href={authUrl}>
              <Button variant={connected ? 'outline' : 'default'}>
                {connected ? 'Reconnect eBay' : 'Connect to eBay'}
              </Button>
            </a>

            {connected && (
              <form action={testConnection}>
                <Button type="submit" variant="outline">
                  Test Connection
                </Button>
              </form>
            )}
          </div>

          {testMessage && (
            <p className={`text-sm mt-3 ${testMessage.ok ? 'text-green-600' : 'text-red-600'}`}>
              {testMessage.text}
            </p>
          )}
        </Card>

        {/* Setup guide */}
        <Card className="p-6">
          <h2 className="text-xl font-bold mb-4">Setup Guide</h2>
          <ol className="space-y-3 text-sm text-gray-700 list-decimal list-inside">
            <li>
              Create a free database at{' '}
              <a
                href="https://supabase.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                supabase.com
              </a>{' '}
              and run the setup SQL from <code className="bg-gray-100 px-1 py-0.5 rounded">DEPLOYMENT.md</code>.
            </li>
            <li>
              Create an application at the{' '}
              <a
                href="https://developer.ebay.com"
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-600 hover:underline"
              >
                eBay Developer Portal
              </a>{' '}
              and copy your App ID, Cert ID, and RuName.
            </li>
            <li>
              Add all environment variables to your Vercel project (see{' '}
              <code className="bg-gray-100 px-1 py-0.5 rounded">DEPLOYMENT.md</code>).
            </li>
            <li>Click <strong>Connect to eBay</strong> above to authorize. Your token is saved automatically.</li>
            <li>Click <strong>Test Connection</strong> to confirm everything is working.</li>
          </ol>
        </Card>

      </div>
    </div>
  );
}

function getStatusMessage(searchParams: { status?: string; error?: string }) {
  if (searchParams.status === 'connected') {
    return { ok: true, text: 'Successfully connected to eBay. Your token has been saved.' };
  }
  if (searchParams.error === 'auth_failed') {
    return { ok: false, text: 'Authorization failed. Please try connecting again.' };
  }
  if (searchParams.error === 'no_code') {
    return { ok: false, text: 'eBay did not return an authorization code. Please try again.' };
  }
  if (searchParams.error === 'auth_config') {
    return { ok: false, text: 'Missing environment variables. Check DEPLOYMENT.md for setup instructions.' };
  }
  return null;
}

function getTestMessage(test?: string) {
  if (test === 'ok') {
    return { ok: true, text: 'Connection test passed — eBay API is responding normally.' };
  }
  if (test === 'fail') {
    return {
      ok: false,
      text: 'Connection test failed. Your token may have expired. Try reconnecting to eBay.',
    };
  }
  if (test === 'not_connected') {
    return { ok: false, text: 'No token found. Please connect to eBay first.' };
  }
  return null;
}
