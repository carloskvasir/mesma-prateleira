import { beforeEach, describe, expect, it } from 'vitest';
import {
  clearComparisonHistory,
  deleteComparisonFromHistory,
  loadSavedComparisons,
  saveComparisonToHistory,
} from './storage';
import type { SavedComparison } from '../types/product';

function createMemoryStorage(): Storage {
  const store = new Map<string, string>();
  return {
    get length() {
      return store.size;
    },
    clear() {
      store.clear();
    },
    getItem(key: string) {
      return store.get(key) ?? null;
    },
    key(index: number) {
      return Array.from(store.keys())[index] ?? null;
    },
    removeItem(key: string) {
      store.delete(key);
    },
    setItem(key: string, value: string) {
      store.set(key, value);
    },
  };
}

const sampleEntry: SavedComparison = {
  id: 'cmp-1',
  title: 'Café da Semana',
  savedAt: '2026-12-07T03:00:00.000Z',
  items: [
    { id: '1', name: 'Café 500g', price: '15,00', quantity: '500', unit: 'g' },
    { id: '2', name: 'Café 1kg', price: '28,00', quantity: '1', unit: 'kg' },
  ],
  winnerName: 'Café 1kg',
  bestEqualizedPrice: 28,
  displayUnitLabel: 'kg',
  savingsPercentageVsSecond: 6.67,
};

describe('storage (histórico local)', () => {
  beforeEach(() => {
    const localStorage = createMemoryStorage();
    Object.defineProperty(globalThis, 'window', {
      value: { localStorage },
      configurable: true,
      writable: true,
    });
  });

  it('retorna lista vazia quando não há dados salvos', () => {
    expect(loadSavedComparisons()).toEqual([]);
  });

  it('salva, carrega, exclui e limpa comparações no localStorage', () => {
    const saved = saveComparisonToHistory(sampleEntry);
    expect(saved).toHaveLength(1);
    expect(loadSavedComparisons()[0]?.title).toBe('Café da Semana');

    const afterDelete = deleteComparisonFromHistory('cmp-1');
    expect(afterDelete).toHaveLength(0);

    saveComparisonToHistory(sampleEntry);
    clearComparisonHistory();
    expect(loadSavedComparisons()).toEqual([]);
  });

  it('lida com JSON corrompido ou não-array no localStorage', () => {
    window.localStorage.setItem('mesma-prateleira:history:v1', '{invalido');
    expect(loadSavedComparisons()).toEqual([]);

    window.localStorage.setItem('mesma-prateleira:history:v1', '"texto"');
    expect(loadSavedComparisons()).toEqual([]);
  });
});
