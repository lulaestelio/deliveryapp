import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Info,
  Lock,
  SquarePen,
} from 'lucide-react';
import {
  ACCOMPANIMENTS,
  formatBRL,
  formatCPF,
  formatPhoneBR,
  isValidCPF,
  lookupCep,
} from '../data/catalog';
import {
  DeliveryAddress,
  DeliverySpeed,
  OrderDraft,
  PersonalData,
} from '../types/store';

interface CheckoutViewProps {
  orderDraft: OrderDraft;
  onUpdateQuantity: (quantity: number) => void;
  onBackToProduct: () => void;
  onFinishOrder: () => void;
}

export function CheckoutView({
  orderDraft,
  onUpdateQuantity,
  onBackToProduct,
  onFinishOrder,
}: CheckoutViewProps) {
  const { product, quantity, accompaniments, detailNote, timing } = orderDraft;

  // Accordion & step state:
  // 1: Dados pessoais
  // 2: Entrega (CEP & Endereço)
  // 3: Escolha uma forma de entrega
  // 4: Opção de pagamento (PIX)
  const [activeStep, setActiveStep] = useState<1 | 2 | 3 | 4>(1);
  const [personalDone, setPersonalDone] = useState(false);
  const [addressDone, setAddressDone] = useState(false);
  const [summaryOpen, setSummaryOpen] = useState(true);

  // Step 1 state
  const [personal, setPersonal] = useState<PersonalData>({
    fullName: '',
    email: '',
    phone: '',
  });
  const [personalError, setPersonalError] = useState<string>('');

  // Step 2 state
  const [address, setAddress] = useState<DeliveryAddress>({
    cep: '',
    cityState: '',
    street: '',
    number: '',
    neighborhood: '',
    complement: '',
  });
  const [cepLoading, setCepLoading] = useState(false);
  const [cepValid, setCepValid] = useState(false);
  const [addressTouched, setAddressTouched] = useState(false);
  const [addressError, setAddressError] = useState<string>('');

  // Step 3 state
  const [deliverySpeed, setDeliverySpeed] = useState<DeliverySpeed>('free');

  // Step 4 state (PIX)
  const [cpf, setCpf] = useState('');
  const [cpfInfoOpen, setCpfInfoOpen] = useState(false);
  const [cpfError, setCpfError] = useState('');

  // PIX modal & confirmation state
  const [pixModalOpen, setPixModalOpen] = useState(false);
  const [pixSecondsLeft, setPixSecondsLeft] = useState(30 * 60);
  const [pixCopied, setPixCopied] = useState(false);
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [orderCode] = useState(() => `ZD-${Math.floor(100000 + Math.random() * 900000)}`);

  const subtotal = product.price * quantity;
  const shippingCost = deliverySpeed === 'fast' ? 7.49 : 0;
  const total = subtotal + (activeStep >= 3 || addressDone ? shippingCost : 0);

  const selectedAccompaniments = ACCOMPANIMENTS.filter((a) => (accompaniments[a.id] || 0) > 0);

  // Live countdown timer when PIX modal is open
  useEffect(() => {
    if (!pixModalOpen || orderConfirmed) return;
    const timer = setInterval(() => {
      setPixSecondsLeft((s) => (s > 0 ? s - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [pixModalOpen, orderConfirmed]);

  // Automatic CEP lookup
  const handleCepChange = async (value: string) => {
    const digits = value.replace(/\D/g, '').slice(0, 8);
    setAddress((prev) => ({ ...prev, cep: digits }));
    if (digits.length === 8) {
      setCepLoading(true);
      const found = await lookupCep(digits);
      setCepLoading(false);
      if (found) {
        setCepValid(true);
        setAddress((prev) => ({
          ...prev,
          cep: digits,
          street: found.street || prev.street,
          neighborhood: found.neighborhood || prev.neighborhood,
          cityState: found.cityState || prev.cityState,
        }));
        setAddressError('');
      } else {
        setCepValid(true);
      }
    } else {
      setCepValid(false);
    }
  };

  const handlePersonalContinue = (e: React.FormEvent) => {
    e.preventDefault();
    const phoneDigits = personal.phone.replace(/\D/g, '');
    if (personal.fullName.trim().length < 3) {
      setPersonalError('Informe seu nome completo.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(personal.email.trim())) {
      setPersonalError('Informe um e-mail válido.');
      return;
    }
    if (phoneDigits.length < 10) {
      setPersonalError('Informe um Celular/Whatsapp válido com DDD.');
      return;
    }
    setPersonalError('');
    setPersonalDone(true);
    setActiveStep(addressDone ? 3 : 2);
  };

  const handleAddressContinue = (e: React.FormEvent) => {
    e.preventDefault();
    setAddressTouched(true);
    const cepDigits = address.cep.replace(/\D/g, '');
    if (cepDigits.length !== 8) {
      setAddressError('Informe um CEP válido com 8 dígitos.');
      return;
    }
    if (!address.street.trim()) {
      setAddressError('Informe o endereço/rua.');
      return;
    }
    if (!address.number.trim()) {
      setAddressError('Informe o número do endereço.');
      return;
    }
    if (!address.neighborhood.trim()) {
      setAddressError('Informe o bairro.');
      return;
    }
    setAddressError('');
    setActiveStep(3);
  };

  const handleDeliverySpeedContinue = () => {
    setAddressDone(true);
    setActiveStep(4);
  };

  const handleFinishPurchase = (e: React.FormEvent) => {
    e.preventDefault();
    const digits = cpf.replace(/\D/g, '');
    if (digits.length !== 11 || !isValidCPF(digits)) {
      setCpfError('Informe um CPF válido com 11 dígitos.');
      return;
    }
    setCpfError('');
    setPixSecondsLeft(30 * 60);
    setOrderConfirmed(false);
    setPixModalOpen(true);
  };

  const pixCopyCode = `00020126580014BR.GOV.BCB.PIX0136zedelivery-ofertas-${orderCode}5204000053039865405${total
    .toFixed(2)
    .replace('.', '')}5802BR5911ZE DELIVERY6009SAO PAULO62070503***6304B14A`;

  const formatTimer = (sec: number) => {
    const m = Math.floor(sec / 60)
      .toString()
      .padStart(2, '0');
    const s = (sec % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleCopyPix = async () => {
    try {
      await navigator.clipboard.writeText(pixCopyCode);
      setPixCopied(true);
      setTimeout(() => setPixCopied(false), 2500);
    } catch {
      setPixCopied(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#F7F8FA] text-[#111827] pb-14">
      {/* Top Checkout Bar (Screenshot 8) */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBackToProduct}
            title="Voltar ao produto"
            className="flex items-center gap-2 cursor-pointer"
          >
            <img
              src="/images/ze_checkout_logo.png"
              alt="Zé Delivery"
              referrerPolicy="no-referrer"
              className="h-9 w-auto object-contain"
            />
          </button>

          <div className="flex items-center gap-2 text-[#1E293B]">
            <Lock className="w-5 h-5 stroke-[1.75]" />
            <div className="leading-tight text-left">
              <p className="text-[11px] font-extrabold tracking-wide uppercase">PAGAMENTO</p>
              <p className="text-[11px] font-medium text-[#475569] uppercase">100% SEGURO</p>
            </div>
          </div>
        </div>

        {/* Yellow Promo Strip */}
        <div className="w-full bg-[#FFCC00] py-2 px-4 text-center">
          <p className="text-[13px] font-bold text-[#111827]">
            Combos do Zé! - Não perca tempo, restam poucas unidades!
          </p>
        </div>
      </header>

      {/* Checkout Body */}
      <main className="max-w-xl mx-auto px-4 pt-5 space-y-4">
        {/* Card 1: Resumo (Screenshot 8) */}
        <section className="bg-white border border-[#E5E7EB] rounded-lg shadow-[0_1px_2px_rgba(0,0,0,0.03)] overflow-hidden">
          <button
            type="button"
            onClick={() => setSummaryOpen((v) => !v)}
            className="w-full px-5 py-4 flex items-start justify-between text-left cursor-pointer"
          >
            <div>
              <h2 className="font-display text-[17px] font-bold text-[#111827]">
                Resumo ({quantity})
              </h2>
              <p className="text-[13.5px] text-[#6B7280] mt-0.5">
                Informações da sua compra
              </p>
            </div>
            {summaryOpen ? (
              <ChevronUp className="w-5 h-5 text-[#4B5563] mt-1 shrink-0" />
            ) : (
              <ChevronDown className="w-5 h-5 text-[#4B5563] mt-1 shrink-0" />
            )}
          </button>

          {summaryOpen && (
            <div className="px-5 pb-5 space-y-4">
              {/* Product Row */}
              <div className="flex items-start gap-4 pt-1">
                <img
                  src={product.image}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-20 h-20 rounded-lg object-cover shrink-0 bg-[#FFCC00]"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[15px] text-[#374151] font-medium">{product.name}</p>
                  <p className="text-[16px] font-bold text-[#111827] tabular-nums mt-0.5">
                    {formatBRL(product.price)}
                  </p>

                  {/* Quantity Selector matching Screenshot 8 */}
                  <div className="mt-2 inline-block relative">
                    <select
                      aria-label="Quantidade"
                      value={quantity}
                      onChange={(e) => onUpdateQuantity(Number(e.target.value))}
                      className="appearance-none bg-[#ECEFF3] text-[#111827] font-medium text-sm rounded-md pl-3.5 pr-9 py-1.5 cursor-pointer focus:outline-none focus:ring-2 focus:ring-[#FFCC00] tabular-nums"
                    >
                      {Array.from({ length: product.availableCombos }, (_, i) => i + 1).map(
                        (num) => (
                          <option key={num} value={num}>
                            {num}
                          </option>
                        )
                      )}
                    </select>
                    <span className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4B5563] text-xs leading-none">
                      ⌄
                    </span>
                  </div>
                </div>
              </div>

              {/* Extras & Timing details if present */}
              {(selectedAccompaniments.length > 0 ||
                detailNote ||
                timing.mode === 'scheduled') && (
                <div className="text-xs text-[#4B5563] space-y-1 border-t border-gray-100 pt-3">
                  {selectedAccompaniments.map((acc) => (
                    <p key={acc.id}>
                      + {accompaniments[acc.id]}x {acc.name}{' '}
                      <span className="text-[#16803C] font-semibold">(Grátis)</span>
                    </p>
                  ))}
                  {detailNote && <p>Observação: {detailNote}</p>}
                  {timing.mode === 'scheduled' && (
                    <p className="text-[#111827] font-medium">
                      Entrega agendada: {timing.day}, {timing.timeSlot}
                    </p>
                  )}
                </div>
              )}

              <hr className="border-[#E5E7EB]" />

              {/* Totals Box */}
              <div className="bg-[#F4F6F9] rounded-lg px-4 py-4 space-y-3 text-[15px]">
                <div className="flex items-center justify-between text-[#6B7280]">
                  <span>Subtotal</span>
                  <span className="tabular-nums text-[#374151]">{formatBRL(subtotal)}</span>
                </div>

                {(activeStep >= 3 || addressDone) && deliverySpeed === 'fast' && (
                  <div className="flex items-center justify-between text-[#6B7280]">
                    <span>Entrega Rápida (20-30 min)</span>
                    <span className="tabular-nums text-[#374151]">{formatBRL(7.49)}</span>
                  </div>
                )}

                <div className="flex items-center justify-between font-bold text-[16px]">
                  <span className="text-[#6B7280] font-semibold">Total</span>
                  <span className="text-[#111827] font-extrabold tabular-nums">
                    {formatBRL(total)}
                  </span>
                </div>
              </div>
            </div>
          )}
        </section>

        {/* Card 2: Dados pessoais (Screenshot 9 & Screenshot 12 summary) */}
        <section className="bg-white border border-[#E5E7EB] rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
          {activeStep === 1 ? (
            <form onSubmit={handlePersonalContinue} className="space-y-4">
              <div>
                <h2 className="font-display text-[22px] font-semibold text-[#111827]">
                  Dados pessoais
                </h2>
                <p className="text-[14px] text-[#6B7280] mt-1 leading-snug">
                  Pedimos apenas as informações essenciais para concluir sua compra com segurança.
                </p>
              </div>

              <div>
                <label
                  htmlFor="full-name"
                  className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                >
                  Nome completo
                </label>
                <input
                  id="full-name"
                  type="text"
                  value={personal.fullName}
                  onChange={(e) => setPersonal((p) => ({ ...p, fullName: e.target.value }))}
                  placeholder="Ex: Mariana Cardoso Silva"
                  className="w-full rounded-lg border border-[#D1D5DB] px-4 py-3 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label
                  htmlFor="email"
                  className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                >
                  E-mail
                </label>
                <input
                  id="email"
                  type="email"
                  value={personal.email}
                  onChange={(e) => setPersonal((p) => ({ ...p, email: e.target.value }))}
                  placeholder="ex: marianacardoso@gmail.com"
                  className="w-full rounded-lg border border-[#D1D5DB] px-4 py-3 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              <div>
                <label
                  htmlFor="phone"
                  className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                >
                  Celular/Whatsapp
                </label>
                <div className="flex items-center rounded-lg border border-[#D1D5DB] focus-within:border-[#2563EB] overflow-hidden">
                  <span className="pl-4 pr-2.5 text-[15px] text-[#6B7280] select-none">+55</span>
                  <input
                    id="phone"
                    type="tel"
                    inputMode="numeric"
                    value={personal.phone}
                    onChange={(e) =>
                      setPersonal((p) => ({ ...p, phone: formatPhoneBR(e.target.value) }))
                    }
                    placeholder="(00) 00000-0000"
                    className="w-full py-3 pr-4 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none tabular-nums"
                  />
                </div>
              </div>

              {personalError && (
                <p className="text-sm font-medium text-[#DC2626]">{personalError}</p>
              )}

              <button
                type="submit"
                className="w-full bg-[#F7C600] hover:bg-[#EBB800] text-[#111827] font-bold text-[15.5px] py-3.5 px-5 rounded-lg flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer"
              >
                <span>Continuar</span>
                <ArrowRight className="w-4 h-4 stroke-[2.25]" />
              </button>
            </form>
          ) : (
            <div className="flex items-start justify-between gap-3">
              <div className="space-y-0.5 text-[14.5px] text-[#111827]">
                <p className="font-bold">{personal.fullName}</p>
                <p className="font-semibold text-[#1F2937]">{personal.email}</p>
                <p className="font-semibold text-[#1F2937] tabular-nums">{personal.phone}</p>
              </div>
              <button
                type="button"
                onClick={() => setActiveStep(1)}
                aria-label="Editar dados pessoais"
                className="p-1.5 text-[#374151] hover:text-black hover:bg-gray-100 rounded-md cursor-pointer"
              >
                <SquarePen className="w-5 h-5" />
              </button>
            </div>
          )}
        </section>

        {/* Card 3: Entrega (Screenshots 10, 11, 12) */}
        {activeStep === 1 && !addressDone ? (
          <section className="bg-white border border-[#E5E7EB] rounded-lg p-5 opacity-50">
            <h2 className="font-display text-[20px] font-semibold text-[#6B7280]">Entrega</h2>
            <p className="text-[14px] text-[#9CA3AF] mt-1">
              Preencha seus dados pessoais para continuar
            </p>
          </section>
        ) : activeStep === 2 || activeStep === 3 ? (
          <section className="bg-white border border-[#E5E7EB] rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-5">
            <div>
              <h2 className="font-display text-[22px] font-semibold text-[#111827]">Entrega</h2>
              <p className="text-[14px] text-[#6B7280] mt-0.5">
                Para quem devemos enviar o pedido?
              </p>
            </div>

            <form onSubmit={handleAddressContinue} className="space-y-4">
              {/* CEP row */}
              <div>
                <label
                  htmlFor="cep"
                  className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                >
                  CEP
                </label>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="relative w-48">
                    <input
                      id="cep"
                      type="text"
                      inputMode="numeric"
                      maxLength={8}
                      value={address.cep}
                      onChange={(e) => handleCepChange(e.target.value)}
                      placeholder="00000000"
                      className={`w-full rounded-lg border px-4 py-3 pr-10 text-[15px] text-[#111827] tabular-nums focus:outline-none ${
                        cepValid
                          ? 'bg-[#F3F5F8] border-[#E5E7EB]'
                          : 'bg-white border-[#D1D5DB] focus:border-[#2563EB]'
                      }`}
                    />
                    {cepValid && (
                      <Check className="w-4 h-4 text-[#16A34A] stroke-[2.5] absolute right-3.5 top-1/2 -translate-y-1/2" />
                    )}
                  </div>

                  {cepLoading && (
                    <span className="text-sm text-[#6B7280]">Buscando CEP...</span>
                  )}

                  {!cepLoading && address.cityState && (
                    <span className="text-[15px] font-medium text-[#1F2937]">
                      {address.cityState}
                    </span>
                  )}
                </div>
              </div>

              {/* Endereço/Rua */}
              <div>
                <label
                  htmlFor="street"
                  className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                >
                  Endereço/Rua
                </label>
                <div className="relative">
                  <input
                    id="street"
                    type="text"
                    value={address.street}
                    onChange={(e) => setAddress((a) => ({ ...a, street: e.target.value }))}
                    placeholder="Nome da rua ou avenida"
                    className={`w-full rounded-lg border px-4 py-3 pr-10 text-[15px] text-[#111827] focus:outline-none ${
                      address.street.trim()
                        ? 'bg-[#F3F5F8] border-[#E5E7EB]'
                        : 'bg-white border-[#D1D5DB] focus:border-[#2563EB]'
                    }`}
                  />
                  {address.street.trim() && (
                    <Check className="w-4 h-4 text-[#16A34A] stroke-[2.5] absolute right-3.5 top-1/2 -translate-y-1/2" />
                  )}
                </div>
              </div>

              {/* Número & Bairro */}
              <div className="grid grid-cols-12 gap-3">
                <div className="col-span-4">
                  <label
                    htmlFor="number"
                    className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                  >
                    Número
                  </label>
                  <input
                    id="number"
                    type="text"
                    value={address.number}
                    onChange={(e) => setAddress((a) => ({ ...a, number: e.target.value }))}
                    placeholder="Nº"
                    className={`w-full rounded-lg border px-3.5 py-3 text-[15px] text-[#111827] focus:outline-none ${
                      !address.number.trim() && (cepValid || addressTouched)
                        ? 'bg-[#FEECEE] border-[#E8B4B8] focus:border-[#E11D48]'
                        : 'bg-white border-[#D1D5DB] focus:border-[#2563EB]'
                    }`}
                  />
                </div>

                <div className="col-span-8">
                  <label
                    htmlFor="neighborhood"
                    className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                  >
                    Bairro
                  </label>
                  <div className="relative">
                    <input
                      id="neighborhood"
                      type="text"
                      value={address.neighborhood}
                      onChange={(e) =>
                        setAddress((a) => ({ ...a, neighborhood: e.target.value }))
                      }
                      placeholder="Seu bairro"
                      className={`w-full rounded-lg border px-4 py-3 pr-10 text-[15px] text-[#111827] focus:outline-none ${
                        address.neighborhood.trim()
                          ? 'bg-[#F3F5F8] border-[#E5E7EB]'
                          : 'bg-white border-[#D1D5DB] focus:border-[#2563EB]'
                      }`}
                    />
                    {address.neighborhood.trim() && (
                      <Check className="w-4 h-4 text-[#16A34A] stroke-[2.5] absolute right-3.5 top-1/2 -translate-y-1/2" />
                    )}
                  </div>
                </div>
              </div>

              {/* Complemento */}
              <div>
                <label
                  htmlFor="complement"
                  className="block text-[14px] font-semibold text-[#1F2937] mb-1.5"
                >
                  Complemento (Opcional)
                </label>
                <input
                  id="complement"
                  type="text"
                  value={address.complement}
                  onChange={(e) => setAddress((a) => ({ ...a, complement: e.target.value }))}
                  placeholder="Apartamento, bloco, referência..."
                  className="w-full rounded-lg border border-[#D1D5DB] px-4 py-3 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB]"
                />
              </div>

              {addressError && (
                <p className="text-sm font-medium text-[#DC2626]">{addressError}</p>
              )}

              {activeStep === 2 && (
                <button
                  type="submit"
                  className="w-full bg-[#F7C600] hover:bg-[#EBB800] text-[#111827] font-bold text-[15.5px] py-3.5 px-5 rounded-lg flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer"
                >
                  <span>Continuar</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.25]" />
                </button>
              )}
            </form>

            {/* Step 3: Escolha uma forma de entrega (Screenshot 11) */}
            {activeStep === 3 && (
              <div className="pt-4 border-t border-gray-200 space-y-3.5">
                <h3 className="text-[15.5px] font-medium text-[#111827]">
                  Escolha uma forma de entrega:
                </h3>

                <div className="space-y-2.5">
                  <button
                    type="button"
                    onClick={() => setDeliverySpeed('free')}
                    className={`w-full rounded-lg border-2 px-4 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      deliverySpeed === 'free'
                        ? 'border-[#2563EB] bg-white'
                        : 'border-[#E5E7EB] bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          deliverySpeed === 'free' ? 'border-[#2563EB]' : 'border-[#93C5FD]'
                        }`}
                      >
                        {deliverySpeed === 'free' && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                        )}
                      </span>
                      <span className="font-semibold text-[14.5px] text-[#111827]">
                        Entrega Grátis (45-60 min)
                      </span>
                    </div>
                    <span className="font-bold text-[14.5px] text-[#111827]">Grátis</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setDeliverySpeed('fast')}
                    className={`w-full rounded-lg border-2 px-4 py-4 flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                      deliverySpeed === 'fast'
                        ? 'border-[#2563EB] bg-white'
                        : 'border-[#E5E7EB] bg-white hover:border-gray-300'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <span
                        className={`w-5 h-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          deliverySpeed === 'fast' ? 'border-[#2563EB]' : 'border-[#93C5FD]'
                        }`}
                      >
                        {deliverySpeed === 'fast' && (
                          <span className="w-2.5 h-2.5 rounded-full bg-[#2563EB]" />
                        )}
                      </span>
                      <span className="font-semibold text-[14.5px] text-[#111827]">
                        Entrega Rápida (20-30 min)
                      </span>
                    </div>
                    <span className="font-bold text-[14.5px] text-[#111827] tabular-nums">
                      R$ 7,49
                    </span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleDeliverySpeedContinue}
                  className="w-full bg-[#F7C600] hover:bg-[#EBB800] text-[#111827] font-bold text-[15.5px] py-3.5 px-5 rounded-lg flex items-center justify-center gap-2 transition-colors active:scale-[0.99] cursor-pointer"
                >
                  <span>Continuar</span>
                  <ArrowRight className="w-4 h-4 stroke-[2.25]" />
                </button>
              </div>
            )}
          </section>
        ) : (
          /* Completed Address & Delivery Summary Card (Screenshot 12) */
          <section className="bg-white border border-[#E5E7EB] rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)]">
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2 className="font-display text-[22px] font-semibold text-[#111827]">
                  Entrega
                </h2>
                <p className="text-[14px] text-[#6B7280] mt-0.5">
                  Para quem devemos enviar o pedido?
                </p>
              </div>

              <button
                type="button"
                onClick={() => setActiveStep(2)}
                aria-label="Editar endereço de entrega"
                className="p-1.5 text-[#374151] hover:text-black hover:bg-gray-100 rounded-md cursor-pointer"
              >
                <SquarePen className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 text-[14.5px] font-bold text-[#111827] space-y-0.5 leading-snug">
              <p>
                {address.street}, {address.number}
                {address.complement ? ` (${address.complement})` : ''}
              </p>
              <p>
                {address.neighborhood}
                {address.cityState ? `, ${address.cityState}` : ''}
              </p>
              <p className="tabular-nums">{address.cep}</p>
              <p className="text-[13px] font-semibold text-[#16803C] pt-1">
                {deliverySpeed === 'free'
                  ? 'Entrega Grátis (45-60 min)'
                  : 'Entrega Rápida (20-30 min) • R$ 7,49'}
              </p>
            </div>
          </section>
        )}

        {/* Card 4: Opção de pagamento (Screenshot 11 locked & Screenshot 12 active PIX) */}
        {activeStep < 4 ? (
          <section className="bg-white border border-[#E5E7EB] rounded-lg p-5 opacity-45">
            <h2 className="font-display text-[20px] font-semibold text-[#6B7280]">
              Opção de pagamento
            </h2>
            <p className="text-[14px] text-[#9CA3AF] mt-1">
              Preencha suas informações de entrega para continuar
            </p>
          </section>
        ) : (
          <section className="bg-white border border-[#E5E7EB] rounded-lg p-5 shadow-[0_1px_2px_rgba(0,0,0,0.03)] space-y-4">
            <div>
              <h2 className="font-display text-[22px] font-semibold text-[#111827]">
                Opção de pagamento
              </h2>
              <p className="text-[14px] text-[#6B7280] mt-0.5">
                Escolha uma forma de pagamento
              </p>
            </div>

            <form onSubmit={handleFinishPurchase} className="space-y-4">
              {/* PIX Card */}
              <div className="relative border border-[#D1D5DB] rounded-lg p-4 pt-5 space-y-3.5">
                {/* Green badge matching Screenshot 12 */}
                <span className="absolute -top-2.5 right-3 bg-[#C8F7D6] text-[#15803D] text-[10.5px] font-extrabold tracking-wider uppercase px-2.5 py-0.5 rounded">
                  APROVAÇÃO IMEDIATA
                </span>

                <div className="flex items-center gap-2.5">
                  <span className="w-5 h-5 rounded-full border-2 border-[#374151] flex items-center justify-center">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#374151]" />
                  </span>

                  {/* PIX Diamond Icon */}
                  <svg
                    viewBox="0 0 24 24"
                    className="w-5 h-5 text-[#4B5563]"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.75"
                    aria-hidden="true"
                  >
                    <path d="M12 3L16.5 7.5L12 12L7.5 7.5L12 3Z" />
                    <path d="M12 12L16.5 16.5L12 21L7.5 16.5L12 12Z" />
                    <path d="M3 12L7.5 7.5L12 12L7.5 16.5L3 12Z" />
                    <path d="M12 12L16.5 7.5L21 12L16.5 16.5L12 12Z" />
                  </svg>

                  <span className="font-bold text-[15px] text-[#111827] tracking-wide">
                    PIX
                  </span>
                </div>

                <div className="space-y-2 pt-1">
                  <p className="font-bold text-[15px] text-[#1F2937] leading-snug">
                    A confirmação do seu pagamento é mais rápida
                  </p>
                  <p className="text-[13.5px] text-[#4B5563] leading-relaxed">
                    Após clicar em &apos;Finalizar compra&apos; você terá 30 minutos para pagar
                    com Pix usando QR Code ou código que será exibido. A confirmação é
                    instantânea.
                  </p>
                </div>

                <div>
                  <div className="flex items-center gap-1.5 mb-1.5">
                    <label htmlFor="cpf" className="text-[14px] font-bold text-[#1F2937]">
                      CPF
                    </label>
                    <button
                      type="button"
                      onClick={() => setCpfInfoOpen((v) => !v)}
                      aria-label="Informação sobre o CPF"
                      className="text-[#374151] hover:text-black cursor-pointer"
                    >
                      <Info className="w-4 h-4" />
                    </button>
                  </div>

                  {cpfInfoOpen && (
                    <p className="text-xs text-[#4B5563] bg-gray-50 border border-gray-200 rounded-md px-3 py-2 mb-2">
                      O CPF é solicitado exclusivamente para identificação do pagador Pix e
                      emissão do comprovante.
                    </p>
                  )}

                  <input
                    id="cpf"
                    type="text"
                    inputMode="numeric"
                    value={cpf}
                    onChange={(e) => {
                      setCpf(formatCPF(e.target.value));
                      if (cpfError) setCpfError('');
                    }}
                    placeholder="000.000.000-00"
                    className="w-full rounded-lg border border-[#D1D5DB] px-4 py-3 text-[15px] text-[#111827] placeholder:text-[#9CA3AF] focus:outline-none focus:border-[#2563EB] tabular-nums"
                  />
                  {cpfError && (
                    <p className="text-sm font-medium text-[#DC2626] mt-1.5">{cpfError}</p>
                  )}
                </div>
              </div>

              <button
                type="submit"
                className="w-full bg-[#F7C600] hover:bg-[#EBB800] text-[#111827] font-bold text-[16px] py-3.5 px-5 rounded-lg shadow-xs transition-colors active:scale-[0.99] cursor-pointer"
              >
                Finalizar compra
              </button>
            </form>
          </section>
        )}
      </main>

      {/* PIX Payment & Confirmation Modal */}
      {pixModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[1px] flex items-center justify-center p-4 overflow-y-auto"
          role="dialog"
          aria-modal="true"
        >
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-5 my-auto">
            {!orderConfirmed ? (
              <>
                <div className="text-center space-y-1">
                  <span className="inline-block bg-[#C8F7D6] text-[#15803D] text-xs font-extrabold px-3 py-1 rounded-full">
                    PIX GERADO • {orderCode}
                  </span>
                  <h3 className="font-display text-xl font-bold text-[#111827] pt-1">
                    Pague {formatBRL(total)} com Pix
                  </h3>
                  <p className="text-sm text-[#6B7280]">
                    Expira em{' '}
                    <strong className="text-[#111827] tabular-nums">
                      {formatTimer(pixSecondsLeft)}
                    </strong>
                  </p>
                </div>

                {/* Crisp deterministic SVG QR Code */}
                <div className="flex justify-center">
                  <div className="p-3 bg-white border border-gray-200 rounded-xl shadow-xs">
                    <svg
                      viewBox="0 0 21 21"
                      className="w-40 h-40 text-[#111827]"
                      shapeRendering="crispEdges"
                      aria-label="QR Code Pix"
                    >
                      <rect width="21" height="21" fill="#FFFFFF" />
                      {/* Finder squares */}
                      <path
                        fill="currentColor"
                        d="M1,1 h7 v7 h-7 z M2,2 v5 h5 v-5 z M3,3 h3 v3 h-3 z
                           M13,1 h7 v7 h-7 z M14,2 v5 h5 v-5 z M15,3 h3 v3 h-3 z
                           M1,13 h7 v7 h-7 z M2,14 v5 h5 v-5 z M3,15 h3 v3 h-3 z
                           M9,2 h1 v2 h-1 z M11,1 h1 v3 h-1 z M9,5 h2 v1 h-2 z
                           M1,9 h2 v1 h-2 z M4,9 h2 v2 h-2 z M7,9 h3 v1 h-3 z
                           M11,8 h2 v2 h-2 z M14,9 h2 v1 h-2 z M17,9 h3 v2 h-3 z
                           M9,11 h1 v2 h-1 z M11,11 h3 v1 h-3 z M15,11 h2 v3 h-2 z
                           M18,12 h2 v2 h-2 z M9,14 h2 v2 h-2 z M12,13 h2 v2 h-2 z
                           M10,17 h2 v3 h-2 z M13,16 h2 v2 h-2 z M16,15 h3 v2 h-3 z
                           M15,19 h4 v1 h-4 z M18,18 h2 v1 h-2 z"
                      />
                    </svg>
                  </div>
                </div>

                {/* Copia e Cola */}
                <div className="space-y-2">
                  <p className="text-xs font-semibold text-[#4B5563]">
                    Ou copie o código Pix Copia e Cola:
                  </p>
                  <div className="bg-[#F3F5F8] border border-gray-200 rounded-lg p-2.5 text-xs text-[#374151] font-mono break-all line-clamp-2">
                    {pixCopyCode}
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyPix}
                    className="w-full py-3 rounded-lg bg-[#FFCC00] hover:bg-[#F2B700] text-[#111827] font-bold text-sm flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Copy className="w-4 h-4" />
                    <span>{pixCopied ? 'Código PIX copiado!' : 'Copiar código PIX'}</span>
                  </button>
                </div>

                <div className="pt-2 border-t border-gray-100 flex flex-col gap-2">
                  <button
                    type="button"
                    onClick={() => setOrderConfirmed(true)}
                    className="w-full py-3 rounded-lg bg-[#16803C] hover:bg-[#136B32] text-white font-bold text-sm cursor-pointer"
                  >
                    Já realizei o pagamento
                  </button>
                  <button
                    type="button"
                    onClick={() => setPixModalOpen(false)}
                    className="w-full py-2 text-xs font-semibold text-[#6B7280] hover:text-[#111827] cursor-pointer"
                  >
                    Voltar e revisar dados
                  </button>
                </div>
              </>
            ) : (
              <div className="text-center space-y-4 py-2">
                <div className="w-16 h-16 rounded-full bg-[#E3F9E5] text-[#16803C] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-10 h-10" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-display text-xl font-bold text-[#111827]">
                    Pedido confirmado!
                  </h3>
                  <p className="text-sm text-[#4B5563]">
                    Pedido <strong>{orderCode}</strong> recebido com sucesso.
                  </p>
                </div>

                <div className="bg-[#F4F6F9] rounded-xl p-4 text-left text-sm space-y-1.5 text-[#374151]">
                  <p>
                    <strong>Item:</strong> {quantity}x {product.name}
                  </p>
                  <p>
                    <strong>Entrega:</strong> {address.street}, {address.number} —{' '}
                    {address.neighborhood}
                  </p>
                  <p>
                    <strong>Previsão:</strong>{' '}
                    {timing.mode === 'scheduled'
                      ? `${timing.day}, ${timing.timeSlot}`
                      : deliverySpeed === 'fast'
                        ? '20-30 min (Entrega Rápida)'
                        : '45-60 min (Entrega Grátis)'}
                  </p>
                  <p>
                    <strong>Total pago via PIX:</strong>{' '}
                    <span className="font-bold text-[#16803C] tabular-nums">
                      {formatBRL(total)}
                    </span>
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => {
                    setPixModalOpen(false);
                    onFinishOrder();
                  }}
                  className="w-full py-3 rounded-lg bg-[#FFCC00] hover:bg-[#F2B700] text-[#111827] font-bold text-sm cursor-pointer"
                >
                  Voltar ao início
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
