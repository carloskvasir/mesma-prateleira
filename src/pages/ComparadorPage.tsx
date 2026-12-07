import { useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import { BookmarkCheck, BookmarkPlus, Plus, RotateCcw, Sparkles } from 'lucide-react';
import presetsData from '../data/presets.json';
import { AdSlotMock } from '../components/AdSlotMock';
import { ProductCard } from '../components/ProductCard';
import { ResultSummary } from '../components/ResultSummary';
import type { PresetComparison, ProductItem, SavedComparison, UnitType } from '../types/product';
import { equalizeProducts } from '../utils/equalizer';
import { saveComparisonToHistory } from '../utils/storage';

const PRESETS = presetsData as PresetComparison[];

function createId(): string {
  if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
    return crypto.randomUUID();
  }
  const bytes = new Uint32Array(2);
  crypto.getRandomValues(bytes);
  return `${Date.now()}-${bytes[0]!.toString(36)}-${bytes[1]!.toString(36)}`;
}

function createEmptyItem(unit: UnitType = 'g'): ProductItem {
  return {
    id: createId(),
    name: '',
    price: '',
    quantity: '',
    unit,
  };
}

interface LocationState {
  reopenItems?: ProductItem[];
  reopenTitle?: string;
}

export function ComparadorPage() {
  const location = useLocation();
  const navState = (location.state as LocationState | null) ?? null;

  const [items, setItems] = useState<ProductItem[]>(() => {
    if (navState?.reopenItems && navState.reopenItems.length >= 2) {
      return navState.reopenItems.map((item) => ({ ...item, id: createId() }));
    }
    return [createEmptyItem('g'), createEmptyItem('g')];
  });

  const [comparisonTitle, setComparisonTitle] = useState<string>(
    () => navState?.reopenTitle ?? '',
  );
  const [showPresets, setShowPresets] = useState(false);
  const [savedFeedback, setSavedFeedback] = useState(false);

  const result = useMemo(() => equalizeProducts(items), [items]);

  const equalizedById = useMemo(() => {
    const map = new Map(result.rankedItems.map((entry) => [entry.id, entry]));
    return map;
  }, [result.rankedItems]);

  const incompatibleSet = useMemo(
    () => new Set(result.incompatibleItemIds),
    [result.incompatibleItemIds],
  );

  function handleItemChange(
    id: string,
    field: keyof Omit<ProductItem, 'id'>,
    value: string,
  ) {
    setSavedFeedback(false);
    setItems((prev) =>
      prev.map((item) => {
        if (item.id !== id) return item;
        if (field === 'unit') {
          return { ...item, unit: value as UnitType };
        }
        return { ...item, [field]: value };
      }),
    );
  }

  function handleAddProduct() {
    const defaultUnit: UnitType =
      result.category === 'volume'
        ? 'ml'
        : result.category === 'unit'
          ? 'un'
          : items[0]?.unit ?? 'g';
    setItems((prev) => [...prev, createEmptyItem(defaultUnit)]);
  }

  function handleRemoveProduct(id: string) {
    setItems((prev) => (prev.length > 2 ? prev.filter((item) => item.id !== id) : prev));
  }

  function handleLoadPreset(preset: PresetComparison) {
    setItems(
      preset.items.map((presetItem) => ({
        id: createId(),
        ...presetItem,
      })),
    );
    setComparisonTitle(preset.title);
    setShowPresets(false);
    setSavedFeedback(false);
  }

  function handleReset() {
    setItems([createEmptyItem('g'), createEmptyItem('g')]);
    setComparisonTitle('');
    setSavedFeedback(false);
  }

  function handleAlignUnits() {
    if (!result.displayUnitLabel) return;
    const targetUnit: UnitType =
      result.displayUnitLabel === 'kg'
        ? 'g'
        : result.displayUnitLabel === 'L'
          ? 'ml'
          : 'un';

    setItems((prev) =>
      prev.map((item) =>
        incompatibleSet.has(item.id) ? { ...item, unit: targetUnit } : item,
      ),
    );
  }

  function handleSaveComparison() {
    if (result.status !== 'ready' || !result.bestDeal) return;

    const autoTitle =
      comparisonTitle.trim() ||
      `Comparação (${result.rankedItems.length} itens • R$/${result.bestDeal.displayUnitLabel})`;

    const entry: SavedComparison = {
      id: createId(),
      title: autoTitle,
      savedAt: new Date().toISOString(),
      items: items.map((item) => ({ ...item })),
      winnerName: result.bestDeal.displayName,
      bestEqualizedPrice: result.bestDeal.equalizedPrice,
      displayUnitLabel: result.bestDeal.displayUnitLabel,
      savingsPercentageVsSecond: result.savingsPercentageVsSecond,
    };

    saveComparisonToHistory(entry);
    setSavedFeedback(true);
  }

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Comparador de Preço por Unidade
          </h1>
          <p className="text-sm text-slate-500">
            Coloque embalagens diferentes na mesma base e evite armadilhas na gôndola.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => setShowPresets((prev) => !prev)}
            className="inline-flex items-center gap-1.5 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-800 transition-colors hover:bg-emerald-100"
          >
            <Sparkles className="h-4 w-4" aria-hidden="true" />
            Carregar exemplo
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:bg-slate-100"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            Limpar
          </button>
        </div>
      </section>

      {showPresets && (
        <section
          aria-label="Exemplos pré-prontos"
          className="rounded-2xl border border-emerald-200 bg-emerald-50/60 p-3.5"
        >
          <p className="mb-2.5 text-xs font-semibold uppercase tracking-wide text-emerald-900">
            Escolha um exemplo real de supermercado
          </p>
          <div className="grid gap-2 sm:grid-cols-2">
            {PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => handleLoadPreset(preset)}
                className="rounded-xl border border-emerald-200/80 bg-white p-3 text-left transition-all hover:border-emerald-400 hover:shadow-xs"
              >
                <p className="text-sm font-semibold text-slate-900">{preset.title}</p>
                <p className="mt-0.5 text-xs text-slate-500">{preset.description}</p>
              </button>
            ))}
          </div>
        </section>
      )}

      <ResultSummary result={result} onAlignUnits={handleAlignUnits} />

      <section aria-label="Produtos para comparar" className="space-y-3">
        {items.map((item, index) => (
          <ProductCard
            key={item.id}
            item={item}
            index={index}
            canRemove={items.length > 2}
            equalized={equalizedById.get(item.id)}
            isIncompatible={incompatibleSet.has(item.id)}
            lockedCategory={index === 0 ? null : result.category}
            onChange={handleItemChange}
            onRemove={handleRemoveProduct}
          />
        ))}
      </section>

      <div className="flex flex-col gap-3 sm:flex-row">
        <button
          type="button"
          onClick={handleAddProduct}
          className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border-2 border-dashed border-slate-300 bg-white px-4 text-sm font-semibold text-slate-700 transition-colors hover:border-emerald-500 hover:bg-emerald-50/40 hover:text-emerald-700"
        >
          <Plus className="h-5 w-5" aria-hidden="true" />
          Adicionar produto
        </button>
      </div>

      {result.status === 'ready' && (
        <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-slate-500">
            Guardar no histórico local
          </p>
          <div className="flex flex-col gap-2.5 sm:flex-row">
            <input
              type="text"
              value={comparisonTitle}
              onChange={(e) => {
                setComparisonTitle(e.target.value);
                setSavedFeedback(false);
              }}
              placeholder="Título opcional (ex: Café no Mercado Central)"
              aria-label="Título opcional da comparação"
              className="h-11 flex-1 rounded-xl border border-slate-300 px-3 text-sm text-slate-900 placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
            />
            <button
              type="button"
              onClick={handleSaveComparison}
              className={`inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl px-4 text-sm font-semibold text-white transition-colors ${
                savedFeedback
                  ? 'bg-emerald-700'
                  : 'bg-slate-900 hover:bg-emerald-600'
              }`}
            >
              {savedFeedback ? (
                <>
                  <BookmarkCheck className="h-4 w-4" aria-hidden="true" />
                  Salvo no histórico!
                </>
              ) : (
                <>
                  <BookmarkPlus className="h-4 w-4" aria-hidden="true" />
                  Salvar comparação
                </>
              )}
            </button>
          </div>
        </section>
      )}

      <AdSlotMock compact />
    </div>
  );
}
