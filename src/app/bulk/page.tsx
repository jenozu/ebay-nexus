import { UploadZone } from '@/components/upload-zone';
import { TaskMonitor } from '@/components/task-monitor';

export default function BulkUploadPage() {
  return (
    <div className="container mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold">Bulk Upload Center</h1>
        <p className="text-gray-600">
          Upload CSV files to create multiple listings at once
        </p>
      </div>
      
      <div className="grid gap-8">
        <UploadZone />
        <TaskMonitor />
      </div>
    </div>
  );
}
