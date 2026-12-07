export type UnitType = 'g' | 'kg' | 'ml' | 'L' | 'un';

export type UnitCategory = 'mass' | 'volume' | 'unit';

export type DisplayUnitLabel = 'kg' | 'L' | 'un';

export interface ProductItem {
  id: string;
  name: string;
  price: string;
  quantity: string;
  unit: UnitType;
}

export interface EqualizedProduct {
  id: string;
  displayName: string;
  originalIndex: number;
  price: number;
  quantity: number;
  unit: UnitType;
  normalizedQuantity: number;
  equalizedPrice: number;
  displayUnitLabel: DisplayUnitLabel;
  isBestDeal: boolean;
  percentageMoreExpensive: number;
  differenceFromBest: number;
}

export type ComparisonStatus = 'empty' | 'incomplete' | 'incompatible' | 'ready';

export interface ComparisonResult {
  status: ComparisonStatus;
  category: UnitCategory | null;
  displayUnitLabel: DisplayUnitLabel | null;
  rankedItems: EqualizedProduct[];
  bestDeal: EqualizedProduct | null;
  secondBest: EqualizedProduct | null;
  savingsPercentageVsSecond: number | null;
  incompatibilityMessage: string | null;
  incompatibleItemIds: string[];
}

export interface PresetItem {
  name: string;
  price: string;
  quantity: string;
  unit: UnitType;
}

export interface PresetComparison {
  id: string;
  title: string;
  description: string;
  category: UnitCategory;
  items: PresetItem[];
}

export interface SavedComparison {
  id: string;
  title: string;
  savedAt: string;
  items: ProductItem[];
  winnerName: string;
  bestEqualizedPrice: number;
  displayUnitLabel: DisplayUnitLabel;
  savingsPercentageVsSecond: number | null;
}
