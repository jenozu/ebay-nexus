import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { Package, ShoppingCart, Upload, Settings } from 'lucide-react';
import Link from 'next/link';

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "eBay Nexus - Order & Listing Management",
  description: "Manage your eBay orders and listings efficiently",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <div className="flex h-screen">
          <aside className="w-64 bg-gray-900 text-white p-6">
            <h1 className="text-2xl font-bold mb-8">eBay Nexus</h1>
            <nav className="space-y-2">
              <Link href="/dashboard" className="flex items-center gap-3 p-3 rounded hover:bg-gray-800 transition">
                <Package className="w-5 h-5" />
                Dashboard
              </Link>
              <Link href="/orders" className="flex items-center gap-3 p-3 rounded hover:bg-gray-800 transition">
                <ShoppingCart className="w-5 h-5" />
                Orders
              </Link>
              <Link href="/bulk" className="flex items-center gap-3 p-3 rounded hover:bg-gray-800 transition">
                <Upload className="w-5 h-5" />
                Bulk Upload
              </Link>
              <Link href="/settings" className="flex items-center gap-3 p-3 rounded hover:bg-gray-800 transition">
                <Settings className="w-5 h-5" />
                Settings
              </Link>
            </nav>
          </aside>
          <main className="flex-1 overflow-auto bg-gray-50">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
