import { useState } from 'react';
import { AlertTriangle, Award, Check, Copy, Info, TrendingDown } from 'lucide-react';
import type { ComparisonResult } from '../types/product';
import { formatCurrencyBRL } from '../utils/equalizer';

interface ResultSummaryProps {
  result: ComparisonResult;
  onAlignUnits?: () => void;
}

export function ResultSummary({ result, onAlignUnits }: ResultSummaryProps) {
  const [copied, setCopied] = useState(false);

  if (result.status === 'incompatible') {
    return (
      <section
        role="alert"
        className="rounded-2xl border border-amber-300 bg-amber-50 p-4 text-amber-950 shadow-xs"
      >
        <div className="flex items-start gap-3">
          <AlertTriangle className="mt-0.5 h-5 w-5 shrink-0 text-amber-600" aria-hidden="true" />
          <div className="flex-1 space-y-2">
            <h2 className="text-sm font-bold">Unidades incompatíveis</h2>
            <p className="text-sm text-amber-900">{result.incompatibilityMessage}</p>
            {onAlignUnits && (
              <button
                type="button"
                onClick={onAlignUnits}
                className="inline-flex items-center rounded-lg bg-amber-600 px-3 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-amber-700"
              >
                Alinhar todos para {result.displayUnitLabel === 'kg' ? 'gramas (g)' : result.displayUnitLabel === 'L' ? 'mililitros (ml)' : 'unidades (un)'}
              </button>
            )}
          </div>
        </div>
      </section>
    );
  }

  if (result.status === 'empty') {
    return (
      <section className="rounded-2xl border border-dashed border-slate-300 bg-white p-4 text-slate-600">
        <div className="flex items-start gap-3">
          <Info className="mt-0.5 h-5 w-5 shrink-0 text-emerald-600" aria-hidden="true" />
          <div className="text-sm">
            <p className="font-semibold text-slate-800">
              Pronto para colocar na mesma prateleira
            </p>
            <p className="mt-0.5 text-slate-500">
              Digite o preço e a quantidade de pelo menos 2 produtos para descobrir em tempo real qual
              tem o menor custo por kg, litro ou unidade.
            </p>
          </div>
        </div>
      </section>
    );
  }

  if (result.status === 'incomplete' && result.bestDeal) {
    return (
      <section className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Cálculo parcial
            </p>
            <p className="mt-0.5 text-sm font-medium text-slate-800">
              {result.bestDeal.displayName}:{' '}
              <span className="font-bold text-emerald-700">
                {formatCurrencyBRL(result.bestDeal.equalizedPrice)}/
                {result.bestDeal.displayUnitLabel}
              </span>
            </p>
          </div>
          <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
            Preencha mais 1 produto para comparar
          </span>
        </div>
      </section>
    );
  }

  if (result.status !== 'ready' || !result.bestDeal) {
    return null;
  }

  const { bestDeal, secondBest, savingsPercentageVsSecond, rankedItems } = result;
  const isTie = Boolean(secondBest?.isBestDeal);
  const savingsText =
    !isTie && savingsPercentageVsSecond !== null && savingsPercentageVsSecond > 0
      ? `${savingsPercentageVsSecond.toFixed(1).replace('.', ',')}% mais barato que a segunda opção`
      : null;

  const summaryLine = `Mesma Prateleira: ${bestDeal.displayName} — ${formatCurrencyBRL(
    bestDeal.equalizedPrice,
  )}/${bestDeal.displayUnitLabel}${savingsText ? ` (${savingsText})` : ''}`;

  async function handleCopySummary() {
    if (navigator.clipboard?.writeText) {
      await navigator.clipboard.writeText(summaryLine);
    }
    setCopied(true);
    window.setTimeout(() => setCopied(false), 2000);
  }

  return (
    <section
      aria-live="polite"
      className="overflow-hidden rounded-2xl border border-emerald-500/40 bg-white shadow-sm"
    >
      <div className="bg-emerald-600 px-4 py-4 text-white">
        <div className="flex items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700/70 px-2.5 py-0.5 text-xs font-semibold text-emerald-50">
              <Award className="h-3.5 w-3.5" aria-hidden="true" />
              {isTie ? 'Empate no menor preço' : 'Melhor opção'}
            </div>
            <h2 className="text-lg font-bold leading-snug">
              {bestDeal.displayName} —{' '}
              <span>
                {formatCurrencyBRL(bestDeal.equalizedPrice)}/{bestDeal.displayUnitLabel}
              </span>
            </h2>
            {savingsText ? (
              <p className="inline-flex items-center gap-1 text-sm font-medium text-emerald-100">
                <TrendingDown className="h-4 w-4 shrink-0" aria-hidden="true" />
                {savingsText}
              </p>
            ) : (
              <p className="text-sm text-emerald-100">
                As melhores opções têm exatamente o mesmo preço por {bestDeal.displayUnitLabel}.
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={() => {
              void handleCopySummary();
            }}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-emerald-700/80 px-3 py-2 text-xs font-semibold text-white transition-colors hover:bg-emerald-800"
          >
            {copied ? (
              <>
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                Copiado!
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                Copiar resumo
              </>
            )}
          </button>
        </div>
      </div>

      <div className="divide-y divide-slate-100">
        {rankedItems.map((item, rankIndex) => (
          <div
            key={item.id}
            className={`flex items-center justify-between gap-3 px-4 py-3 text-sm ${
              item.isBestDeal ? 'bg-emerald-50/50' : 'bg-white'
            }`}
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full text-xs font-bold ${
                  item.isBestDeal
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600'
                }`}
              >
                {rankIndex + 1}º
              </span>
              <div className="min-w-0">
                <p className="truncate font-semibold text-slate-800">{item.displayName}</p>
                <p className="text-xs text-slate-500">
                  {formatCurrencyBRL(item.price)} por {item.quantity} {item.unit}
                </p>
              </div>
            </div>

            <div className="shrink-0 text-right">
              <p
                className={`font-bold ${
                  item.isBestDeal ? 'text-emerald-700' : 'text-slate-800'
                }`}
              >
                {formatCurrencyBRL(item.equalizedPrice)}/{item.displayUnitLabel}
              </p>
              {item.isBestDeal ? (
                <p className="text-xs font-semibold text-emerald-600">Menor custo</p>
              ) : (
                <p className="text-xs font-medium text-rose-600">
                  +{item.percentageMoreExpensive.toFixed(1).replace('.', ',')}% (+
                  {formatCurrencyBRL(item.differenceFromBest)}/{item.displayUnitLabel})
                </p>
              )}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
