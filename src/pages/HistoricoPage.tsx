import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { ArrowUpRight, Award, Calendar, History, Scale, Trash2 } from 'lucide-react';
import type { SavedComparison } from '../types/product';
import { formatCurrencyBRL } from '../utils/equalizer';
import {
  clearComparisonHistory,
  deleteComparisonFromHistory,
  loadSavedComparisons,
} from '../utils/storage';

const DATE_FORMATTER = new Intl.DateTimeFormat('pt-BR', {
  dateStyle: 'short',
  timeStyle: 'short',
});

function formatSavedDate(isoDate: string): string {
  const parsed = new Date(isoDate);
  if (Number.isNaN(parsed.getTime())) return '';
  return DATE_FORMATTER.format(parsed);
}

export function HistoricoPage() {
  const navigate = useNavigate();
  const [history, setHistory] = useState<SavedComparison[]>(() => loadSavedComparisons());

  function handleReopen(entry: SavedComparison) {
    void navigate('/', {
      state: {
        reopenItems: entry.items,
        reopenTitle: entry.title,
      },
    });
  }

  function handleDelete(id: string) {
    setHistory(deleteComparisonFromHistory(id));
  }

  function handleClearAll() {
    clearComparisonHistory();
    setHistory([]);
  }

  return (
    <div className="space-y-5">
      <section className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h1 className="text-xl font-bold tracking-tight text-slate-900 sm:text-2xl">
            Histórico de Comparações
          </h1>
          <p className="text-sm text-slate-500">
            Suas comparações salvas ficam armazenadas localmente neste navegador.
          </p>
        </div>

        {history.length > 0 && (
          <button
            type="button"
            onClick={handleClearAll}
            className="inline-flex items-center gap-1.5 rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-xs font-semibold text-rose-700 transition-colors hover:bg-rose-100"
          >
            <Trash2 className="h-4 w-4" aria-hidden="true" />
            Limpar tudo
          </button>
        )}
      </section>

      {history.length === 0 ? (
        <section className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
            <History className="h-6 w-6" aria-hidden="true" />
          </div>
          <h2 className="mt-4 text-base font-bold text-slate-900">
            Nenhuma comparação salva ainda
          </h2>
          <p className="mx-auto mt-1 max-w-sm text-sm text-slate-500">
            Quando você encontrar a melhor oferta no comparador, clique em{' '}
            <strong className="font-semibold text-slate-700">Salvar comparação</strong> para
            consultá-la depois.
          </p>
          <Link
            to="/"
            className="mt-5 inline-flex items-center gap-2 rounded-xl bg-emerald-600 px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-emerald-700"
          >
            <Scale className="h-4 w-4" aria-hidden="true" />
            Ir para o Comparador
          </Link>
        </section>
      ) : (
        <ul className="space-y-3" aria-label="Lista de comparações salvas">
          {history.map((entry) => (
            <li
              key={entry.id}
              className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs transition-colors hover:border-slate-300"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0 space-y-1">
                  <h2 className="truncate text-base font-bold text-slate-900">
                    {entry.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-500">
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                      {formatSavedDate(entry.savedAt)}
                    </span>
                    <span>{entry.items.length} produtos comparados</span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(entry.id)}
                  aria-label={`Excluir comparação ${entry.title}`}
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-lg text-slate-400 transition-colors hover:bg-rose-50 hover:text-rose-600"
                >
                  <Trash2 className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="mt-3 flex flex-wrap items-center justify-between gap-3 rounded-xl bg-emerald-50/70 px-3 py-2.5">
                <div className="flex items-center gap-2 text-sm">
                  <Award className="h-4 w-4 shrink-0 text-emerald-600" aria-hidden="true" />
                  <span className="font-semibold text-emerald-950">
                    {entry.winnerName}
                  </span>
                  <span className="font-bold text-emerald-700">
                    {formatCurrencyBRL(entry.bestEqualizedPrice)}/{entry.displayUnitLabel}
                  </span>
                  {entry.savingsPercentageVsSecond !== null &&
                    entry.savingsPercentageVsSecond > 0 && (
                      <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-semibold text-emerald-800">
                        -{entry.savingsPercentageVsSecond.toFixed(1).replace('.', ',')}% vs 2º
                      </span>
                    )}
                </div>

                <button
                  type="button"
                  onClick={() => handleReopen(entry)}
                  className="inline-flex items-center gap-1 rounded-lg bg-white px-3 py-1.5 text-xs font-semibold text-slate-800 shadow-xs ring-1 ring-slate-200 transition-colors hover:bg-emerald-600 hover:text-white hover:ring-emerald-600"
                >
                  Reabrir
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
