/**
 * Regression tests for the installable app (PWA) layer.
 *
 * They read the built output and the shipped manifest, so they run after
 * `pnpm build` and pin the contract a browser checks before offering the
 * install action: a manifest at the root, icons of the sizes it declares, a
 * service worker that answers navigations offline, and a page that links all
 * of it. Each test names the spec it protects (`odd/tasks/astro-docs-site.md`).
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const manifest = () => JSON.parse(read('dist/manifest.json'));

const PAGES = [
  'dist/index.html',
  'dist/docs/index.html',
  'dist/docs/09-direcciones-ip/index.html',
  'dist/docs/09-direcciones-ip/1-el-problema-que-resuelven-las-direcciones-ip/index.html',
];

const PNG_SIGNATURE = [0x89, 0x50, 0x4e, 0x47];
const pngSize = (path) => {
  const bytes = readFileSync(new URL(`../${path}`, import.meta.url));
  assert.deepEqual([...bytes.subarray(0, 4)], PNG_SIGNATURE, `${path} no es un PNG`);
  return { width: bytes.readUInt32BE(16), height: bytes.readUInt32BE(20) };
};

test('S16 every page announces the app, not only the home', () => {
  for (const page of PAGES) {
    const html = read(page);

    assert.match(html, /<link rel="manifest" href="\/manifest\.json"/, `${page} no enlaza el manifest`);
    assert.match(html, /<meta name="theme-color" content="#[0-9a-f]{6}"/, `${page} no declara theme-color`);
    assert.match(
      html,
      /<link rel="apple-touch-icon" sizes="180x180" href="\/icons\/apple-touch-icon\.png"/,
      `${page} no trae el icono de iOS`,
    );
    assert.match(html, /<meta name="mobile-web-app-capable" content="yes"/, `${page} no se anuncia como app`);
  }
});

test('S17 the manifest describes an app the icons can stand for', () => {
  const app = manifest();

  assert.equal(app.name, 'Manuales');
  assert.equal(app.short_name, 'Manuales');
  assert.equal(app.lang, 'es');
  assert.equal(app.display, 'standalone');
  assert.equal(app.start_url, '/');
  assert.equal(app.scope, '/');
  assert.match(app.theme_color, /^#[0-9a-f]{6}$/);
  assert.match(app.background_color, /^#[0-9a-f]{6}$/);

  const sizes = app.icons.map((icon) => `${icon.sizes}:${icon.purpose ?? 'any'}`);
  assert.ok(sizes.includes('192x192:any'), `iconos: ${sizes.join(', ')}`);
  assert.ok(sizes.includes('512x512:any'), `iconos: ${sizes.join(', ')}`);
  assert.ok(sizes.includes('512x512:maskable'), `iconos: ${sizes.join(', ')}`);
});

test('S17 every icon the manifest names exists at the size it claims', () => {
  for (const icon of manifest().icons) {
    const path = `dist${icon.src}`;

    assert.ok(existsSync(new URL(`../${path}`, import.meta.url)), `falta ${path}`);
    const [width, height] = icon.sizes.split('x').map(Number);
    assert.deepEqual(pngSize(path), { width, height }, `${path} no mide ${icon.sizes}`);
  }

  assert.deepEqual(pngSize('dist/icons/apple-touch-icon.png'), { width: 180, height: 180 });
});

test('S18 the service worker ships at the root and every page registers it', () => {
  const worker = read('dist/sw.js');

  assert.match(worker, /addEventListener\('fetch'/, 'el worker no atiende peticiones');
  assert.match(worker, /addEventListener\('install'/, 'el worker no precarga nada');
  assert.match(worker, /mode === 'navigate'/, 'el worker no distingue navegaciones');
  assert.match(worker, /(?:cache|caches)\.match\(/, 'el worker no sabe responder sin red');

  // The registration reaches the browser: either inside a bundled module the
  // page references, or inlined in the page Astro ships. Both are the build's
  // own output, which is what a browser actually runs.
  const bundles = readdirSync(new URL('../dist/_astro/', import.meta.url)).filter((file) => file.endsWith('.js'));
  const sources = [...bundles.map((file) => read(`dist/_astro/${file}`)), ...PAGES.map((page) => read(page))];
  const registration = sources.find((source) => source.includes('serviceWorker.register'));

  assert.ok(registration, 'ningún módulo del build registra el service worker');
  assert.match(registration, /serviceWorker\.register\(\s*["'`]\/sw\.js["'`]/);

  for (const page of PAGES) {
    const html = read(page);
    const inPage = html.includes('serviceWorker.register');
    const bundled = bundles.some((file) => html.includes(`/_astro/${file}`));
    assert.ok(inPage || bundled, `${page} no carga el registro del service worker`);
  }
});

test('S19 the shell is precached, so a first offline visit still opens something', () => {
  const worker = read('dist/sw.js');
  const precache = /const PRECACHE = \[([^\]]+)\]/.exec(worker);

  assert.ok(precache, 'el worker no declara qué precarga');
  assert.match(precache[1], /['"]\/['"]/, `precarga: ${precache[1]}`);
  assert.match(worker, /cache\.addAll\(PRECACHE\)/);
  assert.match(worker, /const OFFLINE_FALLBACK = '\/'/, 'no declara la portada como respaldo');
  assert.match(
    worker,
    /(?:cache|caches)\.match\(\s*OFFLINE_FALLBACK\s*\)/,
    'sin red y sin página en caché no tiene a qué volver',
  );
});

test('S20 the install action is opt-in, square and out of the way', () => {
  const component = read('src/components/AppInstall.astro');
  const css = read('src/styles/pwa.css');

  // Hidden until the browser says the app qualifies.
  assert.match(component, /data-app-install[\s\S]{0,120}hidden/, 'el botón no arranca oculto');
  assert.match(component, /beforeinstallprompt/);
  assert.match(
    component,
    /addEventListener\(\s*["'`]beforeinstallprompt["'`][\s\S]{0,200}preventDefault\(\)/,
    'sin preventDefault el navegador muestra su propio cartel',
  );
  assert.match(component, /removeAttribute\(\s*["'`]hidden["'`]\s*\)/, 'el botón nunca se muestra');

  // Square, by the same rule as every other surface (S10).
  for (const match of css.matchAll(/border-radius:\s*([^;]+);/g)) {
    assert.match(match[1].trim(), /^(0|var\(--radius-[a-z]+\))$/, `pwa.css redondea con "${match[1].trim()}"`);
  }
});
