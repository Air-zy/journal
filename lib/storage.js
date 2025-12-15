// just using localStorage for storage..... this is so rushed
const STORAGE_KEY = 'journal_entries_v1';

export function loadEntries() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw);
  } catch (e) {
    console.error('Failed to load entries', e);
    return [];
  }
}

export function saveEntries(entries) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
  } catch (e) {
    console.error('Failed to save entries', e);
  }
}

export function getAllEntries() {
  return loadEntries().sort((a,b) => b.updatedAt - a.updatedAt);
}

export function getEntry(id) {
  return loadEntries().find(e => e.id === id) || null;
}

export function upsertEntry(entry) {
  const entries = loadEntries();
  const now = Date.now();
  if (!entry.id) {
    entry.id = generateId();
    entry.createdAt = now;
  }
  entry.updatedAt = now;
  const idx = entries.findIndex(e => e.id === entry.id);
  if (idx >= 0) {
    entries[idx] = entry;
  } else {
    entries.push(entry);
  }
  saveEntries(entries);
  return entry;
}

export function deleteEntry(id) {
  let entries = loadEntries();
  entries = entries.filter(e => e.id !== id);
  saveEntries(entries);
}

export function generateId() {
  return 'e_' + Math.random().toString(36).slice(2,10);
}
