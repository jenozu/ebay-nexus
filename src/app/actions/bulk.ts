'use server';

import { getAuthenticatedEbay } from '@/lib/ebay';
import { writeFile } from 'fs/promises';
import { join } from 'path';
import { tmpdir } from 'os';

export async function uploadCSV(formData: FormData) {
  const client = await getAuthenticatedEbay();
  if (!client) throw new Error('Not connected to eBay. Please connect in Settings.');

  const file = formData.get('file') as File;
  const bytes = await file.arrayBuffer();
  const buffer = Buffer.from(bytes);

  const tempPath = join(tmpdir(), file.name);
  await writeFile(tempPath, buffer);

  try {
    const task = await client.sell.feed.createTask({
      feedType: 'LMS_ADD_FIXED_PRICE_ITEM',
    });

    await client.sell.feed.uploadFile(task.taskId, tempPath);

    return { taskId: task.taskId, success: true };
  } catch {
    throw new Error('Failed to create bulk upload task. Please try again.');
  }
}
