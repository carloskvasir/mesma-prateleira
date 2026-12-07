import { AlertTriangle, Award, Trash2 } from 'lucide-react';
import type { EqualizedProduct, ProductItem, UnitCategory, UnitType } from '../types/product';
import {
  formatCurrencyBRL,
  getCompatibleUnits,
  getUnitCategory,
} from '../utils/equalizer';

interface ProductCardProps {
  item: ProductItem;
  index: number;
  canRemove: boolean;
  equalized?: EqualizedProduct;
  isIncompatible: boolean;
  lockedCategory: UnitCategory | null;
  onChange: (id: string, field: keyof Omit<ProductItem, 'id'>, value: string) => void;
  onRemove: (id: string) => void;
}

const UNIT_OPTIONS: Array<{ value: UnitType; label: string; category: UnitCategory }> = [
  { value: 'g', label: 'g (gramas)', category: 'mass' },
  { value: 'kg', label: 'kg (quilos)', category: 'mass' },
  { value: 'ml', label: 'ml (mililitros)', category: 'volume' },
  { value: 'L', label: 'L (litros)', category: 'volume' },
  { value: 'un', label: 'un (unidades)', category: 'unit' },
];

export function ProductCard({
  item,
  index,
  canRemove,
  equalized,
  isIncompatible,
  lockedCategory,
  onChange,
  onRemove,
}: ProductCardProps) {
  const isWinner = Boolean(equalized?.isBestDeal);
  const compatibleUnits = lockedCategory ? getCompatibleUnits(lockedCategory) : null;
  const isUnitMismatchWithLock =
    lockedCategory !== null && getUnitCategory(item.unit) !== lockedCategory;

  const cardBorderClass = isIncompatible
    ? 'border-amber-400 bg-amber-50/40 ring-1 ring-amber-300'
    : isWinner
      ? 'border-emerald-500 bg-emerald-50/40 ring-1 ring-emerald-400/60'
      : 'border-slate-200 bg-white';

  return (
    <article
      className={`rounded-2xl border p-4 shadow-xs transition-all ${cardBorderClass}`}
      aria-label={`Produto ${index + 1}`}
    >
      <div className="mb-3 flex items-center justify-between gap-2">
        <div className="flex min-w-0 flex-1 items-center gap-2">
          <span
            className={`inline-flex h-6 shrink-0 items-center justify-center rounded-full px-2.5 text-xs font-semibold ${
              isWinner
                ? 'bg-emerald-600 text-white'
                : isIncompatible
                  ? 'bg-amber-500 text-white'
                  : 'bg-slate-100 text-slate-600'
            }`}
          >
            #{index + 1}
          </span>
          <input
            type="text"
            value={item.name}
            onChange={(e) => onChange(item.id, 'name', e.target.value)}
            placeholder={`Nome do produto (ex: Marca ${String.fromCharCode(65 + (index % 26))})`}
            aria-label={`Nome opcional do item ${index + 1}`}
            className="w-full min-w-0 rounded-lg border border-transparent bg-transparent px-1.5 py-1 text-sm font-medium text-slate-800 placeholder:font-normal placeholder:text-slate-400 hover:border-slate-200 focus:border-emerald-500 focus:bg-white focus:outline-none"
          />
        </div>

        <div className="flex shrink-0 items-center gap-2">
          {isWinner && (
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-semibold text-emerald-800">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              Melhor opção
            </span>
          )}
          {canRemove && (
            <button
              type="button"
              onClick={() => onRemove(item.id)}
              aria-label={`Remover item ${index + 1}`}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-12 gap-2.5">
        <div className="col-span-5">
          <label
            htmlFor={`price-${item.id}`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Preço (R$)
          </label>
          <div className="relative">
            <span className="pointer-events-none absolute inset-y-0 left-3 flex items-center text-sm font-medium text-slate-400">
              R$
            </span>
            <input
              id={`price-${item.id}`}
              type="text"
              inputMode="decimal"
              autoComplete="off"
              value={item.price}
              onChange={(e) => onChange(item.id, 'price', e.target.value)}
              placeholder="0,00"
              className="h-12 w-full rounded-xl border border-slate-300 bg-white pl-9 pr-3 text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
            />
          </div>
        </div>

        <div className="col-span-4">
          <label
            htmlFor={`qty-${item.id}`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Quantidade
          </label>
          <input
            id={`qty-${item.id}`}
            type="text"
            inputMode="decimal"
            autoComplete="off"
            value={item.quantity}
            onChange={(e) => onChange(item.id, 'quantity', e.target.value)}
            placeholder="500"
            className="h-12 w-full rounded-xl border border-slate-300 bg-white px-3 text-base font-semibold text-slate-900 placeholder:font-normal placeholder:text-slate-400 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none"
          />
        </div>

        <div className="col-span-3">
          <label
            htmlFor={`unit-${item.id}`}
            className="mb-1 block text-xs font-medium text-slate-600"
          >
            Unidade
          </label>
          <select
            id={`unit-${item.id}`}
            value={item.unit}
            onChange={(e) => onChange(item.id, 'unit', e.target.value)}
            className={`h-12 w-full rounded-xl border bg-white px-2 text-sm font-semibold text-slate-900 focus:border-emerald-500 focus:ring-2 focus:ring-emerald-500/20 focus:outline-none ${
              isIncompatible || isUnitMismatchWithLock
                ? 'border-amber-400 text-amber-900'
                : 'border-slate-300'
            }`}
          >
            {UNIT_OPTIONS.map((opt) => {
              const isIncompatibleOption =
                compatibleUnits !== null && !compatibleUnits.includes(opt.value);
              return (
                <option key={opt.value} value={opt.value}>
                  {opt.value}
                  {isIncompatibleOption ? ' (outra grandeza)' : ''}
                </option>
              );
            })}
          </select>
        </div>
      </div>

      {isIncompatible && (
        <p className="mt-2.5 flex items-center gap-1.5 text-xs font-medium text-amber-800">
          <AlertTriangle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          Unidade incompatível com o primeiro item preenchido.
        </p>
      )}

      {equalized && !isIncompatible && (
        <div className="mt-3 flex items-center justify-between border-t border-slate-200/70 pt-2.5 text-sm">
          <span className="text-slate-500">Preço equalizado:</span>
          <div className="flex items-center gap-2">
            <span
              className={`font-bold ${
                isWinner ? 'text-emerald-700' : 'text-slate-800'
              }`}
            >
              {formatCurrencyBRL(equalized.equalizedPrice)}/{equalized.displayUnitLabel}
            </span>
            {!isWinner && equalized.percentageMoreExpensive > 0 && (
              <span className="rounded-md bg-rose-50 px-1.5 py-0.5 text-xs font-semibold text-rose-700">
                +{equalized.percentageMoreExpensive.toFixed(1).replace('.', ',')}%
              </span>
            )}
          </div>
        </div>
      )}
    </article>
  );
}
