import { headers } from 'next/headers';

/**
 * Absolute origin of the current deployment, derived from the request.
 * Keeps source_url correct on preview URLs, the production alias and localhost
 * without needing an environment variable per environment.
 */
export async function getBaseUrl(): Promise<string> {
  const h = await headers();
  const host = h.get('x-forwarded-host') ?? h.get('host') ?? 'localhost:3000';
  const proto = h.get('x-forwarded-proto') ?? (host.startsWith('localhost') ? 'http' : 'https');
  return `${proto}://${host}`;
}
