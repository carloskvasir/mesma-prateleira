import type { SavedComparison } from '../types/product';

const STORAGE_KEY = 'mesma-prateleira:history:v1';
const MAX_HISTORY_ITEMS = 30;

export function loadSavedComparisons(): SavedComparison[] {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed as SavedComparison[];
  } catch {
    return [];
  }
}

export function saveComparisonToHistory(entry: SavedComparison): SavedComparison[] {
  const existing = loadSavedComparisons();
  const updated = [entry, ...existing].slice(0, MAX_HISTORY_ITEMS);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage quota errors gracefully
  }
  return updated;
}

export function deleteComparisonFromHistory(id: string): SavedComparison[] {
  const updated = loadSavedComparisons().filter((item) => item.id !== id);
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  } catch {
    // Ignore storage errors gracefully
  }
  return updated;
}

export function clearComparisonHistory(): void {
  try {
    window.localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage errors gracefully
  }
}
