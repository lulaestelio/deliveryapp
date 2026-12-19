import { useEffect, useState } from 'react';
import { Clock, Coins, Info, Instagram, MapPin, Motorbike, Star, X } from 'lucide-react';
import { CUSTOMER_REVIEWS, formatBRL, PRODUCT_OFFERS } from '../data/catalog';
import { ProductOffer } from '../types/store';

interface StorefrontViewProps {
  onSelectProduct: (product: ProductOffer) => void;
}

const INITIAL_PROMO_SECONDS = 41 * 60 + 37;

export function StorefrontView({ onSelectProduct }: StorefrontViewProps) {
  const [infoModal, setInfoModal] = useState<'info' | 'instagram' | null>(null);
  const [promoSecondsLeft, setPromoSecondsLeft] = useState<number>(INITIAL_PROMO_SECONDS);
  const [lightboxImage, setLightboxImage] = useState<{ src: string; alt: string } | null>(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setPromoSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const promoMinutes = Math.floor(promoSecondsLeft / 60)
    .toString()
    .padStart(2, '0');
  const promoSeconds = (promoSecondsLeft % 60).toString().padStart(2, '0');

  const mainOffers = PRODUCT_OFFERS.filter(
    (p) => p.category === 'combos' || p.category === 'fardos'
  );
  const featuredOffer = PRODUCT_OFFERS.find((p) => p.category === 'featured');
  const afterTimerOffers = PRODUCT_OFFERS.filter((p) => p.category === 'after-timer');
  const generalOffers = PRODUCT_OFFERS.filter((p) => p.category === 'gerais');

  const renderStandardOfferCard = (product: ProductOffer) => (
    <button
      key={product.id}
      type="button"
      onClick={() => onSelectProduct(product)}
      className="w-full text-left bg-white border border-[#CFCFCF] rounded-2xl p-4 flex items-center justify-between gap-4 hover:border-[#FFCC00] hover:shadow-md transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FFCC00]"
    >
      <div className="min-w-0 flex-1 space-y-0.5">
        <h3 className="font-display font-bold text-[16.5px] text-[#333333] leading-snug">
          {product.name}
        </h3>
        <p className="text-[13.5px] text-[#555555] leading-snug">{product.description}</p>
        <div className="pt-1 flex flex-col">
          <span className="text-[12.5px] text-[#666666]">de</span>
          <span className="text-[13.5px] text-[#666666] line-through tabular-nums">
            {formatBRL(product.oldPrice)}
          </span>
          <span className="text-[12.5px] text-[#555555]">por</span>
          <span className="text-[17.5px] font-extrabold text-[#16803C] tabular-nums leading-tight">
            {formatBRL(product.price)}
          </span>
        </div>
      </div>

      <div className="w-[112px] h-[112px] sm:w-[120px] sm:h-[120px] shrink-0 rounded-2xl overflow-hidden bg-[#FFCC00]">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover"
        />
      </div>
    </button>
  );

  return (
    <div className="min-h-screen bg-white text-[#222222] pb-14">
      {/* Top Hero Banner */}
      <header className="relative w-full h-36 sm:h-44 bg-[#FFCC00] overflow-hidden select-none">
        <div
          aria-hidden="true"
          className="absolute inset-0 flex items-center justify-center opacity-20 pointer-events-none overflow-hidden"
        >
          <div className="font-display font-black text-black text-4xl sm:text-6xl leading-none tracking-tighter uppercase -rotate-3 whitespace-nowrap">
            BEBIDA GELADA NA HORA DE PEDIR
          </div>
        </div>
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#FFD400]/40 via-transparent to-[#F2B700]/40"
        />

        {/* Top-left ABERTO badge */}
        <div className="relative z-10 max-w-5xl mx-auto px-4 pt-4">
          <span className="inline-flex items-center gap-2 bg-[#E3F9E5] text-[#1B7A2B] font-bold text-xs tracking-wide px-3.5 py-1.5 rounded-full shadow-sm">
            <span className="w-2.5 h-2.5 rounded-full bg-[#4CAF50]" aria-hidden="true" />
            ABERTO
          </span>
        </div>
      </header>

      {/* Rounded white sheet overlapping hero */}
      <main className="relative -mt-8 bg-white rounded-t-[28px] pt-0">
        {/* Centered Avatar Logo */}
        <div className="flex justify-center -mt-14 sm:-mt-16 relative z-20">
          <div className="w-28 h-28 sm:w-32 sm:h-32 rounded-full bg-white p-1.5 shadow-md">
            <img
              src="/images/ze_avatar.png"
              alt="Zé Delivery"
              referrerPolicy="no-referrer"
              className="w-full h-full rounded-full object-cover bg-[#FFCC00]"
            />
          </div>
        </div>

        {/* Store Header Details */}
        <section className="max-w-3xl mx-auto px-4 pt-3 pb-5 text-center">
          <h1 className="font-display text-[26px] sm:text-[30px] font-bold text-[#555555] tracking-tight">
            Zé Delivery
          </h1>

          {/* Social & Info circular yellow buttons */}
          <div className="flex items-center justify-center gap-3 mt-2.5">
            <button
              type="button"
              onClick={() => setInfoModal('instagram')}
              aria-label="Instagram Zé Delivery"
              className="w-11 h-11 rounded-full border-2 border-[#FFCC00] flex items-center justify-center text-[#F2B700] hover:bg-[#FFCC00]/10 transition-colors cursor-pointer"
            >
              <Instagram className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={() => setInfoModal('info')}
              aria-label="Informações da loja"
              className="w-11 h-11 rounded-full border-2 border-[#FFCC00] flex items-center justify-center text-[#F2B700] hover:bg-[#FFCC00]/10 transition-colors cursor-pointer"
            >
              <Info className="w-5 h-5" />
            </button>
          </div>

          {/* Delivery & Rating Metadata */}
          <div className="mt-4 space-y-1.5 text-[13.5px] sm:text-[14px] text-[#333333]">
            <div className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1">
              <span className="inline-flex items-center gap-1.5">
                <Coins className="w-4 h-4 text-[#444444]" />
                <span>Pedido Mínimo</span>
                <strong className="font-bold tabular-nums">R$ 10,00</strong>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Motorbike className="w-4 h-4 text-[#444444]" />
                <span className="font-medium tabular-nums">30-50 min</span>
                <span aria-hidden="true">•</span>
                <span className="text-[#16803C] font-semibold">Grátis</span>
              </span>
            </div>

            <div className="flex items-center justify-center gap-1.5 text-[#333333]">
              <MapPin className="w-4 h-4 text-[#444444] shrink-0" />
              <span>São Luís – MA • 1,6km de você</span>
            </div>

            <div className="flex items-center justify-center gap-2 pt-0.5">
              <Star className="w-4 h-4 fill-[#222222] text-[#222222]" />
              <strong className="font-bold tabular-nums">4,8</strong>
              <span className="text-[#555555]">(136 avaliações)</span>
            </div>
          </div>
        </section>

        {/* Full-width Yellow Promo Banner */}
        <div className="w-full bg-[#FFCC00] py-3.5 px-4 text-center shadow-xs">
          <p className="font-display font-bold text-[15px] sm:text-base text-white drop-shadow-[0_1px_1px_rgba(0,0,0,0.12)]">
            Promoções apenas aqui no Site!. 💛
          </p>
        </div>

        {/* Highlight Boxes & Catalog */}
        <div className="max-w-4xl mx-auto px-4 pt-5 space-y-4">
          {/* Free Delivery & Promo Notice Boxes */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            <div className="border-2 border-[#2E7D32] rounded-2xl py-3 px-4 text-center bg-white">
              <p className="text-[14.5px] text-[#1B6B24]">
                <strong className="font-bold">Entrega Grátis</strong> para{' '}
                <strong className="font-bold">São Luís!</strong>
              </p>
            </div>

            <div className="border-2 border-[#F2C200] rounded-2xl py-3 px-4 text-center bg-white">
              <p className="text-[14px] text-[#B89200] leading-snug">
                Aproveite nossa <strong className="font-bold">promoção com preços irresistíveis</strong>{' '}
                igual cerveja gelada 🍻💛
              </p>
            </div>
          </div>

          {/* Section Title: Combos Mais Vendidos */}
          <div className="pt-2">
            <h2 className="font-display text-[21px] sm:text-[23px] font-bold text-[#EAB308]">
              Combos Mais Vendidos
            </h2>
          </div>

          {/* First 6 Offer Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {mainOffers.map(renderStandardOfferCard)}
          </div>

          {/* Featured Green Highlight Card: Barril 5L - Chopp Heineken */}
          {featuredOffer && (
            <button
              type="button"
              onClick={() => onSelectProduct(featuredOffer)}
              className="w-full text-left bg-white border-2 border-[#2E7D32] rounded-2xl p-4 sm:p-5 flex items-center justify-between gap-4 hover:shadow-md transition-all duration-150 active:scale-[0.99] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#2E7D32]"
            >
              <div className="min-w-0 flex-1 space-y-1.5">
                {featuredOffer.promoBadge && (
                  <span className="inline-block bg-[#F7C600] text-white font-extrabold text-[12px] tracking-wide px-4 py-1 rounded-full shadow-xs">
                    {featuredOffer.promoBadge}
                  </span>
                )}

                <h3 className="font-display font-bold text-[17.5px] text-[#222222] leading-snug pt-0.5">
                  {featuredOffer.name}
                </h3>

                <p className="text-[13.5px] text-[#444444] leading-snug">
                  {featuredOffer.description}
                </p>

                {featuredOffer.promoNote && (
                  <div className="bg-[#ECEEEF] rounded-xl px-3.5 py-2.5 text-[13px] text-[#374151] leading-snug">
                    Promoção valida enquanto durar o estoque!{' '}
                    <strong className="font-bold text-[#1F2937]">Oferta ilimitada!</strong>
                  </div>
                )}

                <div className="pt-0.5 flex flex-col items-start">
                  <span className="text-[12.5px] text-[#666666]">de</span>
                  <span className="text-[13.5px] text-[#666666] line-through tabular-nums">
                    {formatBRL(featuredOffer.oldPrice)}
                  </span>
                  <span className="text-[12.5px] text-[#555555]">por</span>
                  <span className="mt-0.5 inline-block bg-[#0E7415] text-white font-extrabold text-[17px] px-2.5 py-0.5 rounded-md tabular-nums">
                    {formatBRL(featuredOffer.price)}
                  </span>
                </div>

                {featuredOffer.promoHighlight && (
                  <p className="text-[13px] italic text-[#333333] leading-snug pt-0.5">
                    {featuredOffer.promoHighlight}
                  </p>
                )}

                <p className="text-[12.5px] text-[#333333] pt-0.5 leading-snug">
                  🔥 Apenas{' '}
                  <span className="inline-block bg-[#E50914] text-white font-bold px-2 py-0.5 rounded-full text-[11.5px]">
                    {featuredOffer.availableCombos} combos
                  </span>{' '}
                  com esse preço especial
                </p>
              </div>

              <div className="w-[112px] h-[112px] sm:w-[132px] sm:h-[132px] shrink-0 rounded-2xl overflow-hidden bg-[#FFCC00]">
                <img
                  src={featuredOffer.image}
                  alt={featuredOffer.name}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover"
                />
              </div>
            </button>
          )}

          {/* Promotion Countdown Timer Box (41 minutos e 37 segundos) */}
          <section
            aria-label="Tempo restante da promoção"
            className="border-[1.5px] border-[#DC2626] bg-[#FFF0F0] rounded-2xl py-4 px-4 text-center space-y-3"
          >
            <p className="text-[15px] font-semibold text-[#B91C1C]">
              A promoção vai acabar em:
            </p>

            <div className="flex items-center justify-center gap-4">
              <div className="flex flex-col items-center gap-1">
                <div className="w-16 h-14 rounded-xl bg-[#FF0000] text-white font-display font-bold text-[26px] flex items-center justify-center shadow-sm tabular-nums">
                  {promoMinutes}
                </div>
                <span className="text-[13px] font-medium text-[#B91C1C]">Minutos</span>
              </div>

              <div className="flex flex-col items-center gap-1">
                <div className="w-16 h-14 rounded-xl bg-[#FF0000] text-white font-display font-bold text-[26px] flex items-center justify-center shadow-sm tabular-nums">
                  {promoSeconds}
                </div>
                <span className="text-[13px] font-medium text-[#B91C1C]">Segundos</span>
              </div>
            </div>
          </section>

          {/* Offers right below the countdown timer */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {afterTimerOffers.map(renderStandardOfferCard)}
          </div>

          {/* Section Title: Produtos Gerais */}
          <div className="pt-2">
            <h2 className="font-display text-[21px] sm:text-[23px] font-bold text-[#EAB308]">
              Produtos Gerais
            </h2>
          </div>

          {/* Produtos Gerais Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {generalOffers.map(renderStandardOfferCard)}
          </div>

          {/* Customer Reviews Section (Imagens a, b, c, d) */}
          <section className="pt-4 space-y-5">
            {/* Rating Overview Card */}
            <div className="border-[1.5px] border-[#222222] rounded-2xl py-4 px-5 text-center bg-white space-y-1.5">
              <div className="font-display text-[26px] font-bold text-[#222222] tabular-nums leading-none">
                4,8
              </div>

              <div
                className="flex items-center justify-center gap-1 text-[#F4B400]"
                aria-label="Nota 4,8 de 5 estrelas"
              >
                {[0, 1, 2, 3].map((idx) => (
                  <Star key={idx} className="w-5 h-5 fill-[#F4B400] text-[#F4B400]" />
                ))}
                <span className="relative inline-flex w-5 h-5">
                  <Star className="w-5 h-5 text-[#F4B400]" />
                  <span className="absolute inset-0 overflow-hidden w-1/2">
                    <Star className="w-5 h-5 fill-[#F4B400] text-[#F4B400]" />
                  </span>
                </span>
              </div>

              <p className="text-[14.5px] text-[#222222]">
                <strong className="font-bold">136 avaliações</strong> • últimos 90 dias
              </p>
              <p className="text-[14px] text-[#666666] tabular-nums">
                1.007 avaliações no total
              </p>
            </div>

            {/* Individual Customer Reviews */}
            <div className="divide-y divide-[#E5E7EB]">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="py-5 first:pt-1 flex items-center justify-between gap-4"
                >
                  <div className="min-w-0 flex-1 space-y-1.5">
                    <h3 className="font-display font-bold text-[17px] text-[#222222]">
                      {review.author}
                    </h3>

                    <div className="flex items-center gap-1.5">
                      <span className="font-bold text-[14.5px] text-[#222222] tabular-nums">
                        {review.rating}
                      </span>
                      <div className="flex items-center gap-0.5 text-[#F4B400]">
                        {[0, 1, 2, 3, 4].map((idx) => (
                          <Star
                            key={idx}
                            className="w-4 h-4 fill-[#F4B400] text-[#F4B400]"
                          />
                        ))}
                      </div>
                    </div>

                    <p className="text-[14px] text-[#374151] leading-relaxed">
                      {review.comment}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      setLightboxImage({
                        src: review.image,
                        alt: `Foto da avaliação de ${review.author}`,
                      })
                    }
                    className="w-[104px] h-[104px] sm:w-[116px] sm:h-[116px] shrink-0 rounded-2xl overflow-hidden border border-gray-200 hover:opacity-90 transition-opacity cursor-pointer"
                    aria-label={`Ampliar foto de ${review.author}`}
                  >
                    <img
                      src={review.image}
                      alt={`Foto do pedido de ${review.author}`}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                </article>
              ))}
            </div>
          </section>
        </div>
      </main>

      {/* Store Info / Social Modal */}
      {infoModal && (
        <div
          className="fixed inset-0 z-50 bg-black/45 flex items-center justify-center p-4"
          onClick={() => setInfoModal(null)}
        >
          <div
            className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setInfoModal(null)}
              aria-label="Fechar"
              className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full flex items-center justify-center text-gray-500 hover:bg-gray-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {infoModal === 'info' ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/images/ze_avatar.png"
                    alt="Zé Delivery"
                    referrerPolicy="no-referrer"
                    className="w-12 h-12 rounded-full"
                  />
                  <div>
                    <h3 className="font-display font-bold text-lg text-[#222222]">Zé Delivery</h3>
                    <p className="text-xs text-[#16803C] font-semibold">Aberto agora para entregas</p>
                  </div>
                </div>
                <div className="text-sm text-[#444444] space-y-2 pt-1 border-t border-gray-100">
                  <p className="flex items-center gap-2">
                    <Clock className="w-4 h-4 text-[#EAB308] shrink-0" />
                    <span>Horário: Todos os dias, 10h às 02h</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-[#EAB308] shrink-0" />
                    <span>Região: São Luís – MA (entrega grátis promocional)</span>
                  </p>
                  <p className="flex items-center gap-2">
                    <Coins className="w-4 h-4 text-[#EAB308] shrink-0" />
                    <span>Pagamento instantâneo via PIX</span>
                  </p>
                </div>
              </div>
            ) : (
              <div className="space-y-3 text-center pt-2">
                <div className="w-12 h-12 rounded-full bg-[#FFCC00]/20 text-[#D9A700] flex items-center justify-center mx-auto">
                  <Instagram className="w-6 h-6" />
                </div>
                <h3 className="font-display font-bold text-lg text-[#222222]">@zedelivery</h3>
                <p className="text-sm text-[#555555]">
                  Promoções relâmpago válidas exclusivamente para pedidos realizados aqui no site oficial.
                </p>
                <button
                  type="button"
                  onClick={() => setInfoModal(null)}
                  className="w-full py-2.5 rounded-xl bg-[#FFCC00] font-bold text-sm text-[#222222] hover:brightness-95 cursor-pointer"
                >
                  Ver ofertas do dia
                </button>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Review Photo Lightbox */}
      {lightboxImage && (
        <div
          className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
          onClick={() => setLightboxImage(null)}
        >
          <div
            className="relative max-w-sm w-full bg-white rounded-2xl overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxImage(null)}
              aria-label="Fechar foto"
              className="absolute top-3 right-3 z-10 w-9 h-9 rounded-full bg-black/60 text-white flex items-center justify-center hover:bg-black/80 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <img
              src={lightboxImage.src}
              alt={lightboxImage.alt}
              referrerPolicy="no-referrer"
              className="w-full h-auto object-cover"
            />
          </div>
        </div>
      )}
    </div>
  );
}
