/// <reference no-default-lib="true" />
/// <reference lib="esnext" />
/// <reference lib="webworker" />

import { defaultCache } from "@serwist/next/worker";
import type { RuntimeCaching } from "serwist";
import { CacheFirst, NetworkFirst, Serwist } from "serwist";

declare const self: ServiceWorkerGlobalScope & {
  __SW_MANIFEST: Array<{ url: string; revision: string | null }>;
};

const runtimeCaching: RuntimeCaching[] = [
  // HTML documents: prefer network but fall back to cache.
  {
    matcher: ({ request }) => request.destination === "document",
    handler: new NetworkFirst({
      cacheName: "pages",
      networkTimeoutSeconds: 3,
    }),
  },
  // Images: Cache-first for handbook cover/avatars.
  {
    matcher: ({ request }) => request.destination === "image",
    handler: new CacheFirst({
      cacheName: "images",
    }),
  },
  // JSON / API: network-first to keep prices fresh; usable offline.
  {
    matcher: ({ request, url }) =>
      request.destination === "" &&
      (request.headers.get("accept")?.includes("application/json") ||
        url.pathname.endsWith(".json")),
    handler: new NetworkFirst({
      cacheName: "data",
      networkTimeoutSeconds: 5,
    }),
  },
  ...defaultCache,
];

const serwist = new Serwist({
  precacheEntries: self.__SW_MANIFEST,
  skipWaiting: true,
  clientsClaim: true,
  navigationPreload: true,
  runtimeCaching,
  fallbacks: {
    entries: [
      {
        url: "/~offline",
        matcher({ request }) {
          return request.destination === "document";
        },
      },
    ],
  },
});

serwist.addEventListeners();

