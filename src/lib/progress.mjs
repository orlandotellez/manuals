// Reading progress per manual: keeps the furthest chapter reached and treats
// every earlier chapter as completed.

export const PROGRESS_KEY = 'manuals:progress';

export function parseProgress(raw) {
  if (typeof raw !== 'string') return {};

  let value;
  try {
    value = JSON.parse(raw);
  } catch {
    return {};
  }

  if (!value || typeof value !== 'object' || Array.isArray(value)) return {};

  const progress = {};
  for (const [manual, order] of Object.entries(value)) {
    if (Number.isInteger(order) && order > 0) progress[manual] = order;
  }
  return progress;
}

export function advanceProgress(progress, manualId, chapterOrder) {
  if (!Number.isInteger(chapterOrder) || chapterOrder < 1) return progress;
  if (chapterOrder <= (progress[manualId] ?? 0)) return progress;
  return { ...progress, [manualId]: chapterOrder };
}

export function isChapterCompleted(progress, manualId, chapterOrder) {
  return chapterOrder < (progress[manualId] ?? 0);
}
