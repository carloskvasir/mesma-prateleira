import { describe, expect, it } from 'vitest';
import {
  equalizeProducts,
  formatCurrencyBRL,
  getCompatibleUnits,
  getDisplayUnitLabel,
  getUnitCategory,
  parseNumberInput,
} from './equalizer';
import type { ProductItem } from '../types/product';

describe('parseNumberInput', () => {
  it('interpreta valores decimais com vírgula ou ponto', () => {
    expect(parseNumberInput('15,90')).toBeCloseTo(15.9);
    expect(parseNumberInput('15.90')).toBeCloseTo(15.9);
    expect(parseNumberInput('R$ 28,50')).toBeCloseTo(28.5);
    expect(parseNumberInput('1.250,75')).toBeCloseTo(1250.75);
    expect(parseNumberInput('1,250.75')).toBeCloseTo(1250.75);
  });

  it('retorna null para strings vazias ou inválidas', () => {
    expect(parseNumberInput('')).toBeNull();
    expect(parseNumberInput('   ')).toBeNull();
    expect(parseNumberInput('abc')).toBeNull();
    expect(parseNumberInput('12,34,56')).toBeNull();
  });
});

describe('equalizeProducts', () => {
  it('compara corretamente g e kg (500g a R$ 15,00 vs 1kg a R$ 28,00)', () => {
    const items: ProductItem[] = [
      { id: '1', name: 'Café 500g', price: '15,00', quantity: '500', unit: 'g' },
      { id: '2', name: 'Café 1kg', price: '28,00', quantity: '1', unit: 'kg' },
    ];

    const result = equalizeProducts(items);

    expect(result.status).toBe('ready');
    expect(result.category).toBe('mass');
    expect(result.displayUnitLabel).toBe('kg');
    expect(result.bestDeal?.id).toBe('2');
    expect(result.bestDeal?.equalizedPrice).toBeCloseTo(28);
    expect(result.bestDeal?.isBestDeal).toBe(true);
    expect(result.secondBest?.id).toBe('1');
    expect(result.secondBest?.equalizedPrice).toBeCloseTo(30);
    expect(result.secondBest?.percentageMoreExpensive).toBeCloseTo((2 / 28) * 100);
    expect(result.savingsPercentageVsSecond).toBeCloseTo((2 / 30) * 100);
  });

  it('compara corretamente ml e L', () => {
    const items: ProductItem[] = [
      { id: 'a', name: 'Azeite 500ml', price: '39,90', quantity: '500', unit: 'ml' },
      { id: 'b', name: 'Azeite 1L', price: '74,00', quantity: '1', unit: 'L' },
      { id: 'c', name: 'Azeite 250ml', price: '22,50', quantity: '250', unit: 'ml' },
    ];

    const result = equalizeProducts(items);

    expect(result.status).toBe('ready');
    expect(result.category).toBe('volume');
    expect(result.displayUnitLabel).toBe('L');
    expect(result.rankedItems.map((i) => i.id)).toEqual(['b', 'a', 'c']);
    expect(result.rankedItems[0]?.equalizedPrice).toBeCloseTo(74);
    expect(result.rankedItems[1]?.equalizedPrice).toBeCloseTo(79.8);
    expect(result.rankedItems[2]?.equalizedPrice).toBeCloseTo(90);
  });

  it('compara corretamente itens por unidade (un)', () => {
    const items: ProductItem[] = [
      { id: '1', name: 'Pacote 12 rolos', price: '19,20', quantity: '12', unit: 'un' },
      { id: '2', name: 'Pacote 16 rolos', price: '24,00', quantity: '16', unit: 'un' },
    ];

    const result = equalizeProducts(items);

    expect(result.status).toBe('ready');
    expect(result.category).toBe('unit');
    expect(result.displayUnitLabel).toBe('un');
    expect(result.bestDeal?.id).toBe('2');
    expect(result.bestDeal?.equalizedPrice).toBeCloseTo(1.5);
    expect(result.secondBest?.equalizedPrice).toBeCloseTo(1.6);
  });

  it('detecta e bloqueia comparação incompatível entre massa e volume', () => {
    const items: ProductItem[] = [
      { id: '1', name: 'Produto A', price: '10', quantity: '500', unit: 'g' },
      { id: '2', name: 'Produto B', price: '10', quantity: '500', unit: 'ml' },
    ];

    const result = equalizeProducts(items);

    expect(result.status).toBe('incompatible');
    expect(result.incompatibilityMessage).toContain('Massa');
    expect(result.incompatibilityMessage).toContain('Volume');
    expect(result.incompatibleItemIds).toEqual(['2']);
  });

  it('ignora divisão por zero, valores negativos e campos vazios', () => {
    const items: ProductItem[] = [
      { id: '1', name: 'Zero qtd', price: '10', quantity: '0', unit: 'g' },
      { id: '2', name: 'Negativo', price: '-5', quantity: '500', unit: 'g' },
      { id: '3', name: 'Vazio', price: '', quantity: '', unit: 'g' },
    ];

    const result = equalizeProducts(items);

    expect(result.status).toBe('empty');
    expect(result.rankedItems).toHaveLength(0);
    expect(result.bestDeal).toBeNull();
  });

  it('retorna status incomplete quando apenas um item é válido', () => {
    const items: ProductItem[] = [
      { id: '1', name: '', price: '12,00', quantity: '400', unit: 'g' },
      { id: '2', name: '', price: '', quantity: '', unit: 'g' },
    ];

    const result = equalizeProducts(items);

    expect(result.status).toBe('incomplete');
    expect(result.rankedItems).toHaveLength(1);
    expect(result.rankedItems[0]?.displayName).toBe('Item #1');
    expect(result.rankedItems[0]?.equalizedPrice).toBeCloseTo(30);
  });

  it('trata empate marcando ambos os itens como melhor opção', () => {
    const items: ProductItem[] = [
      { id: '1', name: 'Pote 250g', price: '10,00', quantity: '250', unit: 'g' },
      { id: '2', name: 'Pote 500g', price: '20,00', quantity: '500', unit: 'g' },
    ];

    const result = equalizeProducts(items);

    expect(result.status).toBe('ready');
    expect(result.rankedItems[0]?.isBestDeal).toBe(true);
    expect(result.rankedItems[1]?.isBestDeal).toBe(true);
    expect(result.savingsPercentageVsSecond).toBeCloseTo(0);
  });
});

describe('utilitários auxiliares', () => {
  it('formata valores em BRL corretamente', () => {
    expect(formatCurrencyBRL(28)).toContain('28,00');
    expect(formatCurrencyBRL(28)).toContain('R$');
    expect(formatCurrencyBRL(Number.NaN)).toContain('0,00');
  });

  it('retorna categoria, rótulo e unidades compatíveis por grandeza', () => {
    expect(getUnitCategory('g')).toBe('mass');
    expect(getUnitCategory('L')).toBe('volume');
    expect(getUnitCategory('un')).toBe('unit');
    expect(getDisplayUnitLabel('mass')).toBe('kg');
    expect(getDisplayUnitLabel('volume')).toBe('L');
    expect(getDisplayUnitLabel('unit')).toBe('un');
    expect(getCompatibleUnits('mass')).toEqual(['g', 'kg']);
    expect(getCompatibleUnits('volume')).toEqual(['ml', 'L']);
    expect(getCompatibleUnits('unit')).toEqual(['un']);
  });
});
