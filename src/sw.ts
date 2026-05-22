import { defaultCache } from '@serwist/next/worker';
import { installSerwist } from '@serwist/sw';
import { ExpirationPlugin, NetworkFirst } from 'serwist';

declare const self: { __SW_MANIFEST?: Array<unknown> };

installSerwist({
  precacheEntries: (self.__SW_MANIFEST ?? []) as any,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching: [
    ...defaultCache,
    {
      matcher: /^https:\/\/.*\.supabase\.co\/.*/,
      handler: new NetworkFirst({
        cacheName: 'supabase-api',
        networkTimeoutSeconds: 5,
        plugins: [
          new ExpirationPlugin({
            maxEntries: 50,
            maxAgeSeconds: 60 * 5,
            maxAgeFrom: 'last-used',
          }),
        ],
      }),
    },
  ],
});
