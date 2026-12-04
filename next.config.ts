import type { NextConfig } from 'next';
import { initOpenNextCloudflareForDev } from '@opennextjs/cloudflare';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const securityHeaders = [
  {
    key: 'Content-Security-Policy',
    value:
      "default-src 'self'; img-src 'self' data:; style-src 'self' 'unsafe-inline'; script-src 'self' 'unsafe-inline'; connect-src 'self'; frame-ancestors 'none'; base-uri 'self'; form-action 'self'",
  },
  { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
  { key: 'X-Content-Type-Options', value: 'nosniff' },
  { key: 'X-Frame-Options', value: 'DENY' },
  { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
  { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
];

const nextConfig: NextConfig = {
  trailingSlash: true,
  skipTrailingSlashRedirect: true,
  poweredByHeader: false,
  images: { unoptimized: true },
  async headers() {
    return [{ source: '/:path*', headers: securityHeaders }];
  },
  // Ohne festen Root sucht Turbopack im Home-Verzeichnis nach package-lock.json.
  turbopack: { root: dirname(fileURLToPath(import.meta.url)) },
};
export default nextConfig;

// Nur der lokale Entwicklungsserver braucht die Bindings; der Produktionsbuild
// läuft über den generierten Worker und würde sonst lokale DO-Hinweise ausgeben.
if (process.env.NODE_ENV === 'development') {
  initOpenNextCloudflareForDev({ configPath: './freebuff.wrangler.jsonc' });
}
