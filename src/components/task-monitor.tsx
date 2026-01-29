"use client"
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

export function TaskMonitor() {
  // In a real implementation, this would fetch active tasks
  // For now, it's a placeholder component
  
  return (
    <Card className="p-6">
      <h2 className="text-xl font-bold mb-4">Task Monitor</h2>
      <p className="text-gray-600 text-sm">
        Recent feed tasks will appear here. You can check their status and see if uploads completed successfully.
      </p>
      <div className="mt-4 space-y-2">
        <div className="flex items-center justify-between p-3 bg-gray-50 rounded">
          <span className="text-sm font-medium">No active tasks</span>
          <Badge variant="secondary">Idle</Badge>
        </div>
      </div>
    </Card>
  );
}
