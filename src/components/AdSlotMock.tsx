import { ExternalLink, Tag } from 'lucide-react';

interface SponsoredOffer {
  id: string;
  store: string;
  product: string;
  price: string;
  unitPrice: string;
  tag: string;
}

const MOCK_OFFERS: SponsoredOffer[] = [
  {
    id: 'offer-1',
    store: 'Mercado Parceiro',
    product: 'Café Torrado Extra Forte 1kg',
    price: 'R$ 36,90',
    unitPrice: 'R$ 36,90/kg',
    tag: 'Oferta da semana',
  },
  {
    id: 'offer-2',
    store: 'Atacadão Regional',
    product: 'Azeite de Oliva Extra Virgem 500ml',
    price: 'R$ 38,50',
    unitPrice: 'R$ 77,00/L',
    tag: 'Menor R$/L',
  },
];

interface AdSlotMockProps {
  compact?: boolean;
}

export function AdSlotMock({ compact = false }: AdSlotMockProps) {
  if (compact) {
    const offer = MOCK_OFFERS[0]!;
    return (
      <aside
        aria-label="Espaço demonstrativo de oferta patrocinada"
        className="rounded-2xl border border-slate-200/90 bg-slate-100/70 p-3.5 text-slate-700"
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-md bg-slate-200 px-2 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-600">
              <Tag className="h-3 w-3" aria-hidden="true" />
              Patrocinado (Mock)
            </span>
            <span className="text-xs font-medium text-slate-500">{offer.store}</span>
          </div>
          <span className="text-xs font-bold text-emerald-700">{offer.unitPrice}</span>
        </div>
        <p className="mt-1.5 text-sm font-semibold text-slate-800">
          {offer.product} por {offer.price}
        </p>
      </aside>
    );
  }

  return (
    <aside
      aria-label="Demonstração de monetização com ofertas patrocinadas"
      className="rounded-2xl border border-slate-200 bg-white p-4 shadow-xs"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <Tag className="h-4 w-4 text-emerald-600" aria-hidden="true" />
          <h3 className="text-sm font-bold text-slate-900">
            Ofertas patrocinadas da semana
          </h3>
        </div>
        <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-slate-500">
          Slot Mock • Monetização
        </span>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-2">
        {MOCK_OFFERS.map((offer) => (
          <div
            key={offer.id}
            className="flex flex-col justify-between rounded-xl border border-slate-200/80 bg-slate-50/70 p-3"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-medium text-slate-500">{offer.store}</span>
                <span className="rounded-md bg-emerald-100 px-2 py-0.5 text-[11px] font-semibold text-emerald-800">
                  {offer.tag}
                </span>
              </div>
              <p className="mt-1.5 text-sm font-semibold text-slate-900">{offer.product}</p>
            </div>

            <div className="mt-3 flex items-baseline justify-between border-t border-slate-200/70 pt-2">
              <div>
                <span className="text-base font-bold text-slate-900">{offer.price}</span>
                <span className="ml-1.5 text-xs font-semibold text-emerald-700">
                  ({offer.unitPrice})
                </span>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-slate-400">
                Link afiliado
                <ExternalLink className="h-3 w-3" aria-hidden="true" />
              </span>
            </div>
          </div>
        ))}
      </div>

      <p className="mt-3 text-xs text-slate-500">
        Exemplo ilustrativo de como supermercados locais e links afiliados podem exibir ofertas
        transparentes já equalizadas por kg ou litro, sem poluir a experiência de uso.
      </p>
    </aside>
  );
}
