import { useRef, useState } from 'react';
import { ArrowDownCircle, Check, ChevronLeft, Minus, Plus } from 'lucide-react';
import { ACCOMPANIMENTS, formatBRL } from '../data/catalog';
import { ProductOffer } from '../types/store';

interface ProductDetailViewProps {
  product: ProductOffer;
  onBack: () => void;
  onRequestCheckout: (payload: {
    quantity: number;
    accompaniments: Record<string, number>;
    detailNote: string;
  }) => void;
}

export function ProductDetailView({
  product,
  onBack,
  onRequestCheckout,
}: ProductDetailViewProps) {
  const [quantity, setQuantity] = useState<number>(0);
  const [accompaniments, setAccompaniments] = useState<Record<string, number>>({});
  const [detailNote, setDetailNote] = useState<string>('');
  const [showMissingAlert, setShowMissingAlert] = useState<boolean>(false);
  const orderSectionRef = useRef<HTMLDivElement | null>(null);

  const totalAccompaniments = Object.values(accompaniments).reduce((sum, n) => sum + n, 0);
  const totalPrice = quantity * product.price;

  const handleQuantityChange = (delta: number) => {
    setQuantity((prev) => {
      const next = Math.max(0, Math.min(product.availableCombos, prev + delta));
      if (next > 0) setShowMissingAlert(false);
      return next;
    });
  };

  const handleAccompanimentChange = (id: string, delta: number) => {
    setAccompaniments((prev) => {
      const current = prev[id] || 0;
      const nextItem = current + delta;
      if (nextItem < 0) return prev;
      if (delta > 0 && totalAccompaniments >= 2) return prev;
      return { ...prev, [id]: nextItem };
    });
  };

  const handleFinalizeClick = () => {
    if (quantity === 0) {
      setShowMissingAlert(true);
      orderSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    onRequestCheckout({
      quantity,
      accompaniments,
      detailNote: detailNote.trim(),
    });
  };

  return (
    <div className="min-h-screen bg-white text-[#222222] pb-28">
      {/* Floating Top-Left VOLTAR Pill */}
      <div className="sticky top-0 z-30 pointer-events-none">
        <div className="max-w-2xl mx-auto px-3 pt-3">
          <button
            type="button"
            onClick={onBack}
            className="pointer-events-auto inline-flex items-center gap-1 bg-[#FFCC00] hover:bg-[#F5C000] text-white font-bold text-[13px] tracking-wide uppercase px-4 py-2.5 rounded-full shadow-md transition-all active:scale-95 cursor-pointer"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.75]" />
            <span>VOLTAR</span>
          </button>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-xl mx-auto px-4 -mt-4 space-y-6">
        {/* Product Image Card */}
        <div className="flex justify-center pt-1">
          <div className="w-[290px] sm:w-[324px] h-[290px] sm:h-[324px] rounded-[28px] overflow-hidden shadow-sm bg-[#FFCC00]">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>
        </div>

        {/* Product Title & Price Details */}
        <div className="text-center space-y-0.5">
          <h1 className="font-display text-[22px] sm:text-[24px] font-bold text-[#333333]">
            {product.name}
          </h1>
          <p className="text-[15px] text-[#555555] max-w-md mx-auto">
            {product.description}
          </p>

          <div className="pt-1 flex flex-col items-center">
            <span className="text-[13.5px] text-[#666666]">de</span>
            <span className="text-[15px] text-[#666666] line-through tabular-nums">
              {formatBRL(product.oldPrice)}
            </span>
            <span className="text-[13.5px] text-[#555555]">por</span>
            <span className="text-[25px] font-extrabold text-[#16803C] tabular-nums leading-tight">
              {formatBRL(product.price)}
            </span>
          </div>

          <div className="pt-2 flex items-center justify-center gap-1.5 text-[14px] text-[#444444]">
            <ArrowDownCircle className="w-4 h-4 text-[#333333] fill-[#333333] stroke-white" />
            <span>apenas</span>
            <span className="bg-[#E50914] text-white font-bold text-[13px] px-2.5 py-0.5 rounded-full">
              {product.availableCombos} combos
            </span>
            <span>disponíveis</span>
          </div>
        </div>

        {/* Section 1: Escolha seu Pedido */}
        <section
          ref={orderSectionRef}
          className={`rounded-2xl overflow-hidden transition-shadow ${
            showMissingAlert ? 'ring-2 ring-[#E50914]' : ''
          }`}
        >
          <div className="bg-[#D9D9D9] px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-[15px] text-[#222222]">
                Escolha seu Pedido:
              </h2>
              <p className="text-[13px] text-[#333333]">Escolha pelo menos 1 opções.</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="bg-black text-white text-[12px] font-bold px-2 py-0.5 rounded tabular-nums">
                {quantity > 0 ? 1 : 0}/1
              </span>
              <span
                className={`w-5 h-5 rounded-full flex items-center justify-center ${
                  quantity > 0 ? 'bg-[#16803C] text-white' : 'bg-[#16803C] text-white'
                }`}
              >
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
            </div>
          </div>

          <div className="border border-t-0 border-dashed border-[#CFCFCF] rounded-b-2xl px-4 py-4 bg-white flex items-center justify-between gap-3">
            <span className="font-semibold text-[15px] text-[#333333]">{product.name}</span>

            <div className="inline-flex items-center gap-4 border border-[#CFCFCF] rounded-full px-3 py-1.5 min-h-[40px] bg-white">
              <button
                type="button"
                onClick={() => handleQuantityChange(-1)}
                disabled={quantity === 0}
                aria-label={`Remover ${product.name}`}
                className="w-7 h-7 flex items-center justify-center text-[#555555] disabled:opacity-35 hover:text-black cursor-pointer disabled:cursor-default"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-4 text-center font-semibold text-[15px] text-[#444444] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => handleQuantityChange(1)}
                disabled={quantity >= product.availableCombos}
                aria-label={`Adicionar ${product.name}`}
                className="w-7 h-7 flex items-center justify-center text-[#333333] disabled:opacity-35 hover:text-black cursor-pointer disabled:cursor-default"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>
          </div>

          {showMissingAlert && (
            <p className="text-[13px] font-semibold text-[#E50914] px-2 pt-1.5">
              Toque no botão + acima para escolher pelo menos 1 unidade.
            </p>
          )}
        </section>

        {/* Section 2: Turbine seu Combo */}
        <section className="rounded-2xl overflow-hidden">
          <div className="bg-[#D9D9D9] px-4 py-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display font-bold text-[15px] text-[#222222]">
                Turbine seu Combo:
              </h2>
              <p className="text-[13px] text-[#333333]">Escolha até 2 opções</p>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <span className="bg-black text-white text-[12px] font-bold px-2 py-0.5 rounded tabular-nums">
                {totalAccompaniments}/2
              </span>
              <span className="w-5 h-5 rounded-full bg-[#16803C] text-white flex items-center justify-center">
                <Check className="w-3.5 h-3.5 stroke-[3]" />
              </span>
            </div>
          </div>

          <div className="border border-t-0 border-dashed border-[#CFCFCF] rounded-b-2xl divide-y divide-dashed divide-[#D9D9D9] bg-white">
            {ACCOMPANIMENTS.map((item) => {
              const count = accompaniments[item.id] || 0;
              return (
                <div
                  key={item.id}
                  className="px-4 py-3.5 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="font-semibold text-[15px] text-[#333333]">{item.name}</p>
                    <p className="text-[13.5px] font-bold text-[#16803C]">{item.badgeText}</p>
                  </div>

                  <div className="inline-flex items-center gap-4 border border-[#CFCFCF] rounded-full px-3 py-1.5 min-h-[40px] bg-white shrink-0">
                    <button
                      type="button"
                      onClick={() => handleAccompanimentChange(item.id, -1)}
                      disabled={count === 0}
                      aria-label={`Remover ${item.name}`}
                      className="w-7 h-7 flex items-center justify-center text-[#555555] disabled:opacity-35 hover:text-black cursor-pointer disabled:cursor-default"
                    >
                      <Minus className="w-4 h-4" />
                    </button>
                    <span className="w-4 text-center font-semibold text-[15px] text-[#444444] tabular-nums">
                      {count}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleAccompanimentChange(item.id, 1)}
                      disabled={totalAccompaniments >= 2}
                      aria-label={`Adicionar ${item.name}`}
                      className="w-7 h-7 flex items-center justify-center text-[#333333] disabled:opacity-35 hover:text-black cursor-pointer disabled:cursor-default"
                    >
                      <Plus className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* Section 3: Additional Details */}
        <section className="space-y-2 pb-2">
          <label
            htmlFor="detail-note"
            className="block font-display font-bold text-[15px] text-[#333333] leading-snug"
          >
            Adicionar algum detalhe? Deseja Coca Cola Zero ou Tradicional?
          </label>
          <input
            id="detail-note"
            type="text"
            maxLength={140}
            value={detailNote}
            onChange={(e) => setDetailNote(e.target.value)}
            placeholder="Escreva o detalhe aqui ..."
            className="w-full rounded-full border border-[#CFCFCF] px-5 py-3.5 text-[14.5px] text-[#222222] placeholder:text-[#C4C4C4] focus:outline-none focus:border-[#FFCC00]"
          />
          <div className="text-right text-[13px] italic text-[#444444] tabular-nums pr-1">
            {detailNote.length}/140
          </div>
        </section>
      </main>

      {/* Sticky Bottom Action Bar */}
      <div className="fixed bottom-0 left-0 right-0 z-30 bg-white border-t border-gray-200 px-4 py-3 shadow-[0_-4px_12px_rgba(0,0,0,0.04)]">
        <div className="max-w-xl mx-auto flex items-center justify-between gap-4">
          <span className="text-[20px] font-extrabold text-[#16803C] tabular-nums">
            {formatBRL(totalPrice)}
          </span>

          <button
            type="button"
            onClick={handleFinalizeClick}
            className={`rounded-full px-7 py-3.5 font-bold text-[14.5px] uppercase tracking-wide transition-all cursor-pointer active:scale-[0.98] ${
              quantity > 0
                ? 'bg-[#FFCC00] hover:bg-[#F2B700] text-[#1F2937] shadow-sm'
                : 'bg-[#FFD60A] text-white/90 hover:bg-[#FFCC00]'
            }`}
          >
            FINALIZAR PEDIDO
          </button>
        </div>
      </div>
    </div>
  );
}
