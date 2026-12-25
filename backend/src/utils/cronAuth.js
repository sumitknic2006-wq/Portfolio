import { env } from '../config/env.js';

const CRON_SYNC_PATHS = new Set(['/api/v1/dsa/sync/cron', '/dsa/sync/cron']);

/**
 * Extracts the cron secret token from supported headers or query parameters.
 */
export function extractCronSecret(req) {
  const authHeader = req.headers?.['authorization'];
  const cronSecretHeader = req.headers?.['x-cron-secret'];
  const querySecret = req.query?.secret;
  const bearerToken = authHeader?.startsWith('Bearer ') ? authHeader.slice(7) : null;
  return cronSecretHeader || querySecret || bearerToken || null;
}

/**
 * Returns true when the incoming request targets the DSA cron webhook with a valid secret.
 */
export function isAuthorizedCronRequest(req) {
  if (!env.CRON_SECRET || req.method !== 'POST') {
    return false;
  }

  const rawPath = (req.originalUrl || req.path || '').split('?')[0];
  const normalizedPath = rawPath.replace(/\/+$/, '');
  if (!CRON_SYNC_PATHS.has(normalizedPath)) {
    return false;
  }

  return extractCronSecret(req) === env.CRON_SECRET;
}
