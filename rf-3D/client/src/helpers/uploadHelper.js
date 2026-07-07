import mernDashApi from './apiUtils';
import axios from 'axios';

/**
 * Uploads a file directly to Cloudflare R2 using a presigned URL
 * @param {File} file 
 * @returns {Promise<{url: string, id: string}>}
 */
export const uploadFileDirectToR2 = async (file) => {
  // 1. Request presigned upload URL from our backend
  const { data } = await mernDashApi.post('/api/assets/storage/signed-url', {
    filename: file.name,
    file_type: file.type
  });

  if (!data || !data.status || !data.uploadUrl) {
    throw new Error(data?.message || 'Failed to generate upload URL.');
  }

  const { uploadUrl, publicUrl, key } = data;

  // 2. Upload file directly to Cloudflare R2
  await axios.put(uploadUrl, file, {
    headers: {
      'Content-Type': file.type
    }
  });

  return {
    url: publicUrl,
    id: key
  };
};
