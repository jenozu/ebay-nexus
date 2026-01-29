'use server'
import { ebay, initializeToken } from '@/lib/ebay';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';

export async function uploadCSV(formData: FormData) {
  initializeToken();
  
  const file = formData.get('file') as File;
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);
  
  // Save temporarily using OS temp directory (cross-platform)
  const tempPath = join(tmpdir(), file.name);
  await writeFile(tempPath, buffer);
  
  try {
    // Create feed task
    const task = await ebay.sell.feed.createTask({
      feedType: 'LMS_ADD_FIXED_PRICE_ITEM',
    });
    
    // Upload file
    await ebay.sell.feed.uploadFile(task.taskId, tempPath);
    
    return { taskId: task.taskId, success: true };
  } catch (error) {
    console.error('Bulk upload error:', error);
    throw new Error('Failed to create bulk upload task');
  }
}
