const paths = {
  salsa: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2"/><path d="M6 12a6 6 0 0 1 6-6m6 6a6 6 0 0 1-6 6"/>',
  merengue: '<path d="m6 5 9 2-3 14-9-2L6 5Zm2 4 4 1m-5 3 4 1m-5 3 4 1m4 3 7-13M7 3l8 2"/>',
  'pop-rock': '<path d="m13 9 6-6 2 2-6 6m-2-2c-3-3-6-1-6 2-2 0-4 1-4 4a6 6 0 0 0 6 6c3 0 4-2 4-4 3 0 5-3 2-6m-6 4 2 2"/>',
  'juan-luis-guerra': '<path d="m14 13-6 7-3-3 7-6m2 2a5 5 0 1 0-2-2m3-5 4 4M5 17l-2 2 2 2"/>',
  navidad: '<path d="m14 11 5-6 2 2-6 5m-1-1c-2-2-4-1-5 1l-2 1a4 4 0 1 0 5 5l1-2c2-1 3-3 2-4M5 4v4m-2-2h4"/><circle cx="10" cy="15" r="1"/>',
  note: '<path d="M9 17V6l11-3v11M9 17a3 2 0 1 1-6 0 3 2 0 0 1 6 0Zm11-3a3 2 0 1 1-6 0 3 2 0 0 1 6 0ZM9 9l11-3"/>',
  next: '<path d="m9 6 6 6-6 6"/>',
  back: '<path d="m14 6-6 6 6 6"/>',
  play: '<path fill="currentColor" stroke="none" d="M8 5.7a1 1 0 0 0-1.5.9v10.8a1 1 0 0 0 1.5.9l9.3-5.4a1 1 0 0 0 0-1.8Z"/>',
};

export function icon(name) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + paths[name] + '</svg>';
}
