import crypto from 'crypto';
import { env } from '../config/env.js';

export function createCloudinaryUploadSignature() {
  const timestamp = Math.floor(Date.now() / 1000);

  if (!env.cloudinaryApiSecret) {
    return { signature: 'mock-signature', timestamp };
  }

  const signature = crypto
    .createHash('sha1')
    .update(`timestamp=${timestamp}${env.cloudinaryApiSecret}`)
    .digest('hex');

  return { signature, timestamp };
}
