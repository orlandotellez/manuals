/**
 * Chapter progress (S21): advancing past a chapter marks it completed, and the
 * mark shows in every chapter list of that manual. The pure rule is exercised
 * directly; the rest reads the built site so markup, script and stylesheet have
 * to agree on the value the browser sees.
 */

import { test } from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { PROGRESS_KEY, advanceProgress, isChapterCompleted, parseProgress } from '../src/lib/progress.mjs';

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), 'utf8');
const MANUAL = '09-direcciones-ip';

test('S21 arriving at chapter 2 completes chapter 1, not chapter 2', () => {
  const atOne = advanceProgress({}, MANUAL, 1);
  assert.equal(isChapterCompleted(atOne, MANUAL, 1), false);

  const atTwo = advanceProgress(atOne, MANUAL, 2);
  assert.equal(isChapterCompleted(atTwo, MANUAL, 1), true);
  assert.equal(isChapterCompleted(atTwo, MANUAL, 2), false);
});

test('S21 progress is a high-water mark per manual and never goes backwards', () => {
  const jumped = advanceProgress({}, MANUAL, 5);
  for (const order of [1, 2, 3, 4]) assert.equal(isChapterCompleted(jumped, MANUAL, order), true);
  assert.equal(isChapterCompleted(jumped, MANUAL, 5), false);

  const back = advanceProgress(jumped, MANUAL, 2);
  assert.equal(isChapterCompleted(back, MANUAL, 4), true, 'volver atrás desmarcó capítulos');

  const other = advanceProgress(jumped, '10-redes-ejercicio-analisis-ipv4', 1);
  assert.equal(isChapterCompleted(other, MANUAL, 4), true, 'otro manual pisó el avance');
  assert.equal(isChapterCompleted(other, '10-redes-ejercicio-analisis-ipv4', 1), false);
});

test('S21 unreadable storage is treated as empty progress', () => {
  assert.deepEqual(parseProgress(null), {});
  assert.deepEqual(parseProgress('not json'), {});
  assert.deepEqual(parseProgress('[1,2]'), {});
  assert.deepEqual(parseProgress('{"a": "x", "b": 3, "c": -2, "d": 1.5}'), { b: 3 });
});

test('S21 chapter lists carry the order and the check, and the page marks them', () => {
  const chapter = read(`dist/docs/${MANUAL}/5-las-clases-de-direcciones-el-legado/index.html`);

  assert.match(chapter, /class="docs"[^>]*data-manual="09-direcciones-ip"/);
  assert.match(chapter, /data-current-order="5"/);
  assert.ok((chapter.match(/class="chapter-check"/g) ?? []).length >= 20, 'faltan checks en la columna');

  const cover = read(`dist/docs/${MANUAL}/index.html`);
  assert.match(cover, /class="chapters__link"[^>]*data-chapter-order="\d+"/);
  assert.ok((cover.match(/class="chapter-check"/g) ?? []).length >= 10, 'faltan checks en la portada');

  assert.ok(chapter.includes(PROGRESS_KEY), 'el sitio no lee el progreso guardado');
  assert.ok(chapter.includes('localStorage'), 'el sitio no persiste el progreso');
});

test('S21 completed chapters show their check in the column and on the cover', () => {
  const css = read('src/styles/docs.css');

  for (const selector of [".docs-nav__chapter[data-complete='true']", ".chapters__link[data-complete='true']"]) {
    assert.ok(css.includes(selector), `falta la regla ${selector}`);
  }

  assert.match(css, /\.chapter-check\s*\{[^}]*display:\s*none/);
  assert.match(css, /data-complete='true'\]\s+\.chapter-check\s*\{[^}]*display:/);
});
