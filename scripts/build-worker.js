import { createHash } from 'node:crypto';
import { readdir, readFile, writeFile } from 'node:fs/promises';
import { relative } from 'node:path';

const files = (await readdir('dist', { recursive: true, withFileTypes: true }))
  .filter(entry => entry.isFile() && entry.name !== 'sw.js')
  .map(entry => './' + relative('dist', entry.parentPath + '/' + entry.name))
  .sort();

const hash = createHash('sha256');
for (const path of files) hash.update(await readFile('dist/' + path));
const version = hash.digest('hex').slice(0, 16);

await writeFile('dist/sw.js', `
const prefix = 'mi-musica:' + self.registration.scope + ':';
const current = prefix + '${version}';
const files = ${JSON.stringify(files)};

self.addEventListener('install', event => {
  event.waitUntil(caches.open(current)
    .then(cache => cache.addAll(files))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    const obsolete = keys.filter(key => key.startsWith(prefix) && key !== current);
    await Promise.all(obsolete.map(key => caches.delete(key)));
    await self.clients.claim();
    if (obsolete.length) {
      const windows = await self.clients.matchAll({ type: 'window' });
      await Promise.all(windows
        .filter(client => client.url.startsWith(self.registration.scope))
        .map(client => client.navigate(client.url)));
    }
  })());
});

self.addEventListener('fetch', event => {
  const { request } = event;
  if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

  if (request.mode === 'navigate') {
    event.respondWith(fetch(request).catch(async () =>
      (await (await caches.open(current)).match('./index.html')) ?? Response.error()
    ));
    return;
  }

  if (files.some(file => new URL(file, self.registration.scope).href === request.url)) {
    event.respondWith(caches.open(current).then(async cache =>
      (await cache.match(request)) ?? fetch(request)
    ));
  }
});
`);
