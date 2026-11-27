import './styles.css';
import { categories } from './catalog.js';
import { icon } from './icons.js';

const app = document.querySelector('#app');

function element(tag, className, value) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (value) node.textContent = value;
  return node;
}

function glyph(name, className) {
  const node = element('span', className);
  node.innerHTML = icon(name);
  return node;
}

function card(label, image, action, href) {
  const link = element('a', 'card');
  link.href = href;
  link.append(
    glyph(image, 'card-icon'),
    element('span', 'card-label', label),
    glyph(action, 'card-action')
  );
  return link;
}

function musicHref(value) {
  try {
    const url = new URL(value);
    if (url.origin !== 'https://music.youtube.com') return null;

    return url.href;
  } catch {
    return null;
  }
}

function render(focus = false) {
  const category = categories.find(({ id }) => location.hash === '#' + id);
  document.title = category ? category.name + ' · Mi Música' : 'Mi Música';

  const header = element('header', 'header');
  const heading = element('h1', '', category?.name ?? 'Mi Música');
  heading.tabIndex = -1;

  if (category) {
    const back = element('a', 'back');
    back.href = '#inicio';
    back.append(glyph('back', 'back-icon'), document.createTextNode('Volver'));
    header.append(back);
  }
  const title = element('div', 'title');
  const logo = element('img', 'brand-logo');
  logo.src = new URL('./icons/speaker-green-192.png', document.baseURI).href;
  logo.alt = '';
  logo.width = 52;
  logo.height = 52;
  title.append(heading, logo);
  header.append(title);

  const list = element('ul', 'cards');
  const rows = category
    ? category.entries.flatMap(({ name, url }) => {
        const href = musicHref(url);
        if (!href) return [];
        return [card(name, 'note', 'play', href)];
      })
    : categories.map(({ id, name }) => card(name, id, 'next', '#' + id));

  for (const row of rows) {
    const item = element('li');
    item.append(row);
    list.append(item);
  }

  app.replaceChildren(header, rows.length ? list : element('p', 'empty', 'Las listas y los artistas aparecerán aquí.'));
  if (focus) {
    window.scrollTo(0, 0);
    heading.focus({ preventScroll: true });
  }
}

render();
window.addEventListener('hashchange', () => render(true));

if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  window.addEventListener('load', async () => {
    const registration = await navigator.serviceWorker.register('./sw.js').catch(() => null);
    if (!registration) return;

    const checkForUpdate = () => {
      if (!document.hidden && navigator.onLine) registration.update().catch(() => {});
    };
    document.addEventListener('visibilitychange', checkForUpdate);
    window.addEventListener('online', checkForUpdate);
  });
}
