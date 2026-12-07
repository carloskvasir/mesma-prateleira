import { NavLink } from 'react-router-dom';
import { History, Info, Scale } from 'lucide-react';

const navLinkBase =
  'inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors';

export function Navbar() {
  return (
    <header className="sticky top-0 z-30 border-b border-slate-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex max-w-3xl items-center justify-between gap-2 px-4 py-3">
        <NavLink
          to="/"
          className="flex items-center gap-2.5 text-slate-900 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-emerald-600 text-white shadow-sm">
            <Scale className="h-5 w-5" aria-hidden="true" />
          </span>
          <div className="leading-tight">
            <span className="block text-base font-bold tracking-tight text-slate-900">
              Mesma Prateleira
            </span>
            <span className="hidden text-xs text-slate-500 sm:block">
              Preço justo por kg, L ou un
            </span>
          </div>
        </NavLink>

        <nav aria-label="Navegação principal" className="flex items-center gap-1">
          <NavLink
            to="/"
            end
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            <Scale className="h-4 w-4" aria-hidden="true" />
            <span>Comparar</span>
          </NavLink>

          <NavLink
            to="/historico"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            <History className="h-4 w-4" aria-hidden="true" />
            <span>Histórico</span>
          </NavLink>

          <NavLink
            to="/sobre"
            className={({ isActive }) =>
              `${navLinkBase} ${
                isActive
                  ? 'bg-emerald-50 text-emerald-700'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              }`
            }
          >
            <Info className="h-4 w-4" aria-hidden="true" />
            <span>Sobre</span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
