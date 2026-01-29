"use client"
import { useState } from 'react';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Upload } from 'lucide-react';
import { uploadCSV } from '@/app/actions/bulk';

export function UploadZone() {
  const [file, setFile] = useState<File | null>(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0];
    if (selectedFile && selectedFile.name.endsWith('.csv')) {
      setFile(selectedFile);
    }
  };

  const handleUpload = async () => {
    if (!file) return;
    
    setUploading(true);
    const formData = new FormData();
    formData.append('file', file);
    
    try {
      await uploadCSV(formData);
      setFile(null);
      alert('Upload started! Check task monitor for status.');
    } catch (error) {
      alert('Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card className="p-8">
      <div className="border-2 border-dashed border-gray-300 rounded-lg p-12 text-center">
        <Upload className="w-12 h-12 mx-auto mb-4 text-gray-400" />
        <input
          type="file"
          accept=".csv"
          onChange={handleFileChange}
          className="hidden"
          id="csv-upload"
        />
        <label htmlFor="csv-upload">
          <Button variant="outline" asChild>
            <span>Select CSV File</span>
          </Button>
        </label>
        {file && (
          <div className="mt-4">
            <p className="text-sm text-gray-600">{file.name}</p>
            <Button onClick={handleUpload} disabled={uploading} className="mt-2">
              {uploading ? 'Uploading...' : 'Upload & Process'}
            </Button>
          </div>
        )}
      </div>
    </Card>
  );
}
