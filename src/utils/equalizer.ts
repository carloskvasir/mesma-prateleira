import type {
  ComparisonResult,
  DisplayUnitLabel,
  EqualizedProduct,
  ProductItem,
  UnitCategory,
  UnitType,
} from '../types/product';

interface UnitMeta {
  category: UnitCategory;
  baseFactor: number;
  displayFactor: number;
  displayLabel: DisplayUnitLabel;
}

const UNIT_META: Record<UnitType, UnitMeta> = {
  g: { category: 'mass', baseFactor: 1, displayFactor: 1000, displayLabel: 'kg' },
  kg: { category: 'mass', baseFactor: 1000, displayFactor: 1000, displayLabel: 'kg' },
  ml: { category: 'volume', baseFactor: 1, displayFactor: 1000, displayLabel: 'L' },
  L: { category: 'volume', baseFactor: 1000, displayFactor: 1000, displayLabel: 'L' },
  un: { category: 'unit', baseFactor: 1, displayFactor: 1, displayLabel: 'un' },
};

const CATEGORY_LABELS: Record<UnitCategory, string> = {
  mass: 'Massa (g, kg)',
  volume: 'Volume (ml, L)',
  unit: 'Unidade (un)',
};

const COMPATIBLE_UNITS: Record<UnitCategory, UnitType[]> = {
  mass: ['g', 'kg'],
  volume: ['ml', 'L'],
  unit: ['un'],
};

const BRL_FORMATTER = new Intl.NumberFormat('pt-BR', {
  style: 'currency',
  currency: 'BRL',
});

const EPSILON = 1e-6;

export function getUnitCategory(unit: UnitType): UnitCategory {
  return UNIT_META[unit].category;
}

export function getCategoryLabel(category: UnitCategory): string {
  return CATEGORY_LABELS[category];
}

export function getCompatibleUnits(category: UnitCategory): UnitType[] {
  return COMPATIBLE_UNITS[category];
}

export function getDisplayUnitLabel(category: UnitCategory): DisplayUnitLabel {
  if (category === 'mass') return 'kg';
  if (category === 'volume') return 'L';
  return 'un';
}

export function formatCurrencyBRL(value: number): string {
  if (!Number.isFinite(value)) {
    return BRL_FORMATTER.format(0);
  }
  return BRL_FORMATTER.format(value);
}

/**
 * Converte string numérica digitada no formato pt-BR ("15,90", "1.250,50") ou EN ("15.90").
 * Retorna null para entradas vazias, inválidas ou não numéricas.
 */
export function parseNumberInput(raw: string): number | null {
  const cleaned = raw.trim().replace(/^R\$\s*/i, '').replace(/\s+/g, '');
  if (!cleaned) {
    return null;
  }

  let normalized = cleaned;
  const hasComma = cleaned.includes(',');
  const hasDot = cleaned.includes('.');

  if (hasComma && hasDot) {
    // Decide o separador decimal pelo último símbolo encontrado
    if (cleaned.lastIndexOf(',') > cleaned.lastIndexOf('.')) {
      normalized = cleaned.replace(/\./g, '').replace(',', '.');
    } else {
      normalized = cleaned.replace(/,/g, '');
    }
  } else if (hasComma) {
    normalized = cleaned.replace(',', '.');
  }

  if (!/^-?\d+(\.\d+)?$/.test(normalized)) {
    return null;
  }

  const parsed = Number(normalized);
  return Number.isFinite(parsed) ? parsed : null;
}

/**
 * Equaliza uma lista de produtos para a mesma unidade base (1 kg, 1 L ou 1 un)
 * e retorna o ranking ordenado do menor para o maior preço equalizado.
 */
export function equalizeProducts(items: ProductItem[]): ComparisonResult {
  const validEntries: Array<{
    item: ProductItem;
    originalIndex: number;
    price: number;
    quantity: number;
    meta: UnitMeta;
  }> = [];

  for (let index = 0; index < items.length; index += 1) {
    const item = items[index];
    if (!item) continue;

    const price = parseNumberInput(item.price);
    const quantity = parseNumberInput(item.quantity);

    if (price === null || quantity === null || price <= 0 || quantity <= 0) {
      continue;
    }

    const meta = UNIT_META[item.unit];
    validEntries.push({ item, originalIndex: index, price, quantity, meta });
  }

  if (validEntries.length === 0) {
    return {
      status: 'empty',
      category: null,
      displayUnitLabel: null,
      rankedItems: [],
      bestDeal: null,
      secondBest: null,
      savingsPercentageVsSecond: null,
      incompatibilityMessage: null,
      incompatibleItemIds: [],
    };
  }

  const primaryEntry = validEntries[0]!;
  const primaryCategory = primaryEntry.meta.category;

  const incompatibleEntries = validEntries.filter(
    (entry) => entry.meta.category !== primaryCategory,
  );

  if (incompatibleEntries.length > 0) {
    const otherCategories = Array.from(
      new Set(incompatibleEntries.map((entry) => getCategoryLabel(entry.meta.category))),
    );

    return {
      status: 'incompatible',
      category: primaryCategory,
      displayUnitLabel: primaryEntry.meta.displayLabel,
      rankedItems: [],
      bestDeal: null,
      secondBest: null,
      savingsPercentageVsSecond: null,
      incompatibilityMessage: `Unidades incompatíveis: não é possível comparar ${getCategoryLabel(
        primaryCategory,
      )} com ${otherCategories.join(' e ')}. Ajuste as unidades para a mesma grandeza.`,
      incompatibleItemIds: incompatibleEntries.map((entry) => entry.item.id),
    };
  }

  const computed: EqualizedProduct[] = validEntries.map((entry) => {
    const normalizedQuantity = entry.quantity * entry.meta.baseFactor;
    const equalizedPrice = (entry.price / normalizedQuantity) * entry.meta.displayFactor;
    const trimmedName = entry.item.name.trim();

    return {
      id: entry.item.id,
      displayName: trimmedName || `Item #${entry.originalIndex + 1}`,
      originalIndex: entry.originalIndex,
      price: entry.price,
      quantity: entry.quantity,
      unit: entry.item.unit,
      normalizedQuantity,
      equalizedPrice,
      displayUnitLabel: entry.meta.displayLabel,
      isBestDeal: false,
      percentageMoreExpensive: 0,
      differenceFromBest: 0,
    };
  });

  computed.sort((a, b) => {
    const diff = a.equalizedPrice - b.equalizedPrice;
    if (Math.abs(diff) < EPSILON) {
      return a.originalIndex - b.originalIndex;
    }
    return diff;
  });

  const bestDeal = computed[0]!;
  const rankedItems: EqualizedProduct[] = computed.map((item) => {
    const differenceFromBest = Math.max(0, item.equalizedPrice - bestDeal.equalizedPrice);
    const isBestDeal = differenceFromBest < EPSILON;
    const percentageMoreExpensive = isBestDeal
      ? 0
      : (differenceFromBest / bestDeal.equalizedPrice) * 100;

    return {
      ...item,
      isBestDeal,
      differenceFromBest,
      percentageMoreExpensive,
    };
  });

  if (rankedItems.length < 2) {
    return {
      status: 'incomplete',
      category: primaryCategory,
      displayUnitLabel: primaryEntry.meta.displayLabel,
      rankedItems,
      bestDeal: rankedItems[0] ?? null,
      secondBest: null,
      savingsPercentageVsSecond: null,
      incompatibilityMessage: null,
      incompatibleItemIds: [],
    };
  }

  const winner = rankedItems[0]!;
  const secondBest = rankedItems[1]!;
  const savingsPercentageVsSecond =
    secondBest.equalizedPrice > 0
      ? ((secondBest.equalizedPrice - winner.equalizedPrice) / secondBest.equalizedPrice) * 100
      : 0;

  return {
    status: 'ready',
    category: primaryCategory,
    displayUnitLabel: primaryEntry.meta.displayLabel,
    rankedItems,
    bestDeal: winner,
    secondBest,
    savingsPercentageVsSecond: Math.max(0, savingsPercentageVsSecond),
    incompatibilityMessage: null,
    incompatibleItemIds: [],
  };
}
