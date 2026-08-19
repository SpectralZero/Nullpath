// ============================================================
// NullPath Progress Tracker — LocalStorage-based user state
// Tracks learned tools, mastery completion, bookmarks
// ============================================================

const STORAGE_KEY = 'nullpath_progress';

function getProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : createDefault();
  } catch {
    return createDefault();
  }
}

function saveProgress(data) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch { /* quota exceeded — silently fail */ }
}

function createDefault() {
  return {
    learnedTools: [],    // tool IDs marked as "I know this"
    completedMastery: [], // mastery section IDs marked complete
    bookmarks: [],       // arbitrary route bookmarks
    lastVisited: [],     // last 10 visited pages
    created: Date.now(),
  };
}

// ── Tool Progress ──

export function isToolLearned(toolId) {
  return getProgress().learnedTools.includes(toolId);
}

export function toggleToolLearned(toolId) {
  const p = getProgress();
  const idx = p.learnedTools.indexOf(toolId);
  if (idx === -1) {
    p.learnedTools.push(toolId);
  } else {
    p.learnedTools.splice(idx, 1);
  }
  saveProgress(p);
  return p.learnedTools.includes(toolId);
}

export function getLearnedToolCount() {
  return getProgress().learnedTools.length;
}

export function getLearnedTools() {
  return getProgress().learnedTools;
}

// ── Mastery Progress ──

export function isMasteryCompleted(sectionId) {
  return getProgress().completedMastery.includes(sectionId);
}

export function toggleMasteryCompleted(sectionId) {
  const p = getProgress();
  const idx = p.completedMastery.indexOf(sectionId);
  if (idx === -1) {
    p.completedMastery.push(sectionId);
  } else {
    p.completedMastery.splice(idx, 1);
  }
  saveProgress(p);
  return p.completedMastery.includes(sectionId);
}

export function getCompletedMasteryCount() {
  return getProgress().completedMastery.length;
}

// ── Bookmarks ──

export function isBookmarked(route) {
  return getProgress().bookmarks.includes(route);
}

export function toggleBookmark(route) {
  const p = getProgress();
  const idx = p.bookmarks.indexOf(route);
  if (idx === -1) {
    p.bookmarks.push(route);
  } else {
    p.bookmarks.splice(idx, 1);
  }
  saveProgress(p);
  return p.bookmarks.includes(route);
}

export function getBookmarks() {
  return getProgress().bookmarks;
}

// ── Visit Tracking ──

export function trackVisit(route) {
  const p = getProgress();
  p.lastVisited = [route, ...p.lastVisited.filter(r => r !== route)].slice(0, 10);
  saveProgress(p);
}

export function getLastVisited() {
  return getProgress().lastVisited;
}

// ── Stats ──

export function getProgressStats() {
  const p = getProgress();
  return {
    toolsLearned: p.learnedTools.length,
    masteryCompleted: p.completedMastery.length,
    bookmarks: p.bookmarks.length,
    lastVisited: p.lastVisited.length,
  };
}

// ── Reset ──

export function resetProgress() {
  saveProgress(createDefault());
}
