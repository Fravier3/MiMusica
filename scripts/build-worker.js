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
  event.waitUntil(caches.open(current).then(cache => cache.addAll(files)));
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(prefix) && key !== current)
      .map(key => caches.delete(key))
  )));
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
