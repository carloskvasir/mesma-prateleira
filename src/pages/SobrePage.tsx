import { Link } from 'react-router-dom';
import { ArrowRight, Calculator, Scale, ShieldCheck, TrendingDown } from 'lucide-react';
import { AdSlotMock } from '../components/AdSlotMock';

export function SobrePage() {
  return (
    <div className="space-y-6">
      <section className="rounded-2xl border border-emerald-200 bg-emerald-600 p-6 text-white shadow-sm">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-700/80 px-3 py-1 text-xs font-semibold text-emerald-50">
          <Scale className="h-3.5 w-3.5" aria-hidden="true" />
          Sobre o Mesma Prateleira
        </div>
        <h1 className="mt-3 text-2xl font-bold tracking-tight">
          Transparência real no corredor do supermercado
        </h1>
        <p className="mt-2 text-sm leading-relaxed text-emerald-50">
          O <strong>Mesma Prateleira</strong> equaliza produtos de pesos, volumes ou quantidades
          diferentes para a mesma unidade base (<strong>R$/kg</strong>, <strong>R$/L</strong> ou{' '}
          <strong>R$/un</strong>), ajudando você a decidir em segundos qual embalagem realmente
          compensa.
        </p>
        <Link
          to="/"
          className="mt-4 inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2.5 text-sm font-semibold text-emerald-700 shadow-xs transition-colors hover:bg-emerald-50"
        >
          Experimentar o Comparador
          <ArrowRight className="h-4 w-4" aria-hidden="true" />
        </Link>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <Calculator className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-sm font-bold text-slate-900">1. Digite os dados</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Informe apenas o preço e o peso/volume de duas ou mais opções da gôndola. O nome do
            produto é opcional.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <TrendingDown className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-sm font-bold text-slate-900">2. Veja o vencedor na hora</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            O cálculo é reativo em tempo real e mostra exatamente quanto você economiza em relação
            à segunda opção.
          </p>
        </div>

        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
            <ShieldCheck className="h-5 w-5" aria-hidden="true" />
          </div>
          <h2 className="mt-3 text-sm font-bold text-slate-900">3. 100% privado e offline</h2>
          <p className="mt-1 text-xs leading-relaxed text-slate-600">
            Nenhum dado pessoal é enviado a servidores. O histórico fica salvo apenas no seu
            dispositivo via localStorage.
          </p>
        </div>
      </section>

      <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
        <h2 className="text-base font-bold text-slate-900">
          O que é reduflação (shrinkflation)?
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          <strong>Reduflação</strong> é a prática de reduzir o peso ou volume de um produto mantendo
          o preço igual — ou até mais alto. Embalagens passam de 500g para 400g, de 1L para 900ml
          ou de 200g para 165g, dificultando a conta de cabeça enquanto você está no corredor.
        </p>
        <div className="mt-4 grid gap-3 rounded-xl bg-slate-50 p-3.5 text-sm sm:grid-cols-2">
          <div className="rounded-lg border border-slate-200 bg-white p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
              Parece mais barato
            </p>
            <p className="mt-1 font-bold text-slate-900">Pacote 400g por R$ 13,60</p>
            <p className="mt-0.5 text-xs font-semibold text-rose-600">
              Equivale a R$ 34,00/kg (+13,3%)
            </p>
          </div>
          <div className="rounded-lg border border-emerald-200 bg-emerald-50/70 p-3">
            <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
              Realmente mais barato
            </p>
            <p className="mt-1 font-bold text-slate-900">Pacote 500g por R$ 15,00</p>
            <p className="mt-0.5 text-xs font-semibold text-emerald-700">
              Equivale a R$ 30,00/kg (Melhor opção)
            </p>
          </div>
        </div>
      </section>

      <section className="space-y-3">
        <div>
          <h2 className="text-base font-bold text-slate-900">
            Modelo de sustentabilidade e monetização
          </h2>
          <p className="mt-1 text-sm text-slate-600">
            Para manter o comparador 100% gratuito para o consumidor, a plataforma prevê espaços
            discretos e claramente identificados para ofertas patrocinadas de mercados locais e
            links de afiliados já equalizados por unidade.
          </p>
        </div>

        <AdSlotMock />
      </section>
    </div>
  );
}
