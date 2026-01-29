"use client"
import { useState } from 'react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { shipOrder } from '@/app/actions/orders';
import { Package } from 'lucide-react';

export function ShipOrderDialog({ order }: { order: any }) {
  const [open, setOpen] = useState(false);
  const [tracking, setTracking] = useState('');
  const [carrier, setCarrier] = useState('USPS');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await shipOrder(order.orderId, tracking, carrier);
      setOpen(false);
      // Trigger page refresh
      window.location.reload();
    } catch (error) {
      alert('Failed to ship order');
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button size="sm" variant="outline">
          <Package className="w-4 h-4 mr-2" />
          Ship
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Ship Order {order.orderId}</DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <Label htmlFor="carrier">Carrier</Label>
            <Input
              id="carrier"
              value={carrier}
              onChange={(e) => setCarrier(e.target.value)}
              placeholder="USPS, UPS, FedEx..."
            />
          </div>
          <div>
            <Label htmlFor="tracking">Tracking Number</Label>
            <Input
              id="tracking"
              value={tracking}
              onChange={(e) => setTracking(e.target.value)}
              placeholder="Enter tracking number"
              required
            />
          </div>
          <Button type="submit" className="w-full" disabled={loading}>
            {loading ? 'Shipping...' : 'Mark as Shipped'}
          </Button>
        </form>
      </DialogContent>
    </Dialog>
  );
}
