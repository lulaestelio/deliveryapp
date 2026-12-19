import { AccompanimentOption, CustomerReview, ProductOffer } from '../types/store';

export const PRODUCT_OFFERS: ProductOffer[] = [
  {
    id: 'combo-tanqueray',
    name: 'Combo Tanqueray',
    description: '1 garrafa de tanqueray 750ml, 4 gelos saborizados e 4 energéticos!',
    oldPrice: 207.86,
    price: 59.9,
    image: '/images/tanqueray.png',
    availableCombos: 2,
    category: 'combos',
  },
  {
    id: 'combo-jack-daniels',
    name: 'Combo Jack Daniels',
    description: '1 garrafa de Jack Daniels 700ml, 4 gelos saborizados e 4 energéticos!',
    oldPrice: 198.69,
    price: 54.8,
    image: '/images/jack_daniels.png',
    availableCombos: 2,
    category: 'combos',
  },
  {
    id: 'combo-absolut',
    name: 'Combo Absolut',
    description: '1 garrafa de Absolut 750ml, 4 gelos saborizados e 4 energéticos!',
    oldPrice: 136.67,
    price: 47.34,
    image: '/images/absolut.png',
    availableCombos: 2,
    category: 'combos',
  },
  {
    id: 'fardo-heineken',
    name: 'Fardo de Heineken',
    description: 'Fardo com 12 unidades de 474ml',
    oldPrice: 94.99,
    price: 37.43,
    image: '/images/heineken.png',
    availableCombos: 2,
    category: 'fardos',
  },
  {
    id: 'fardo-budweiser',
    name: 'Fardo de budweiser',
    description: 'Fardo com 12 unidades de 474ml',
    oldPrice: 74.76,
    price: 34.21,
    image: '/images/budweiser.png',
    availableCombos: 2,
    category: 'fardos',
  },
  {
    id: 'fardo-corona',
    name: 'Fardo de Corona',
    description: 'Fardo com 24 unidades de 330ml',
    oldPrice: 117.43,
    price: 53.17,
    image: '/images/corona.png',
    availableCombos: 2,
    category: 'fardos',
  },
  {
    id: 'barril-heineken',
    name: 'Barril 5L - Chopp Heineken',
    description: 'Barril 5L - Chopp Heineken para você poder aproveitar com a galera!',
    oldPrice: 98.32,
    price: 48.74,
    image: '/images/barril_heineken.png',
    availableCombos: 6,
    category: 'featured',
    isFeatured: true,
    promoBadge: 'MAIS VENDIDO 🧡',
    promoNote: 'Promoção valida enquanto durar o estoque! Oferta ilimitada!',
    promoHighlight: 'Um dos combos mais pedidos da casa pelo seu custo-benefício!',
  },
  {
    id: 'barril-budweiser',
    name: 'Barril 5L - Chopp Budweiser',
    description: 'Barril 5L - Chopp Budweiser',
    oldPrice: 88.54,
    price: 47.36,
    image: '/images/barril_budweiser.png',
    availableCombos: 4,
    category: 'after-timer',
  },
  {
    id: 'fardo-brahma',
    name: 'Fardo de Brahma',
    description: 'Fardo com 12 unidades de 350ml',
    oldPrice: 44.17,
    price: 17.32,
    image: '/images/brahma.png',
    availableCombos: 3,
    category: 'after-timer',
  },
  {
    id: 'fardo-skol',
    name: 'Fardo de Skol',
    description: 'Fardo com 12 unidades de 350ml',
    oldPrice: 42.27,
    price: 19.74,
    image: '/images/skol.png',
    availableCombos: 3,
    category: 'after-timer',
  },
  {
    id: 'combo-grey-goose',
    name: 'Combo Grey Goose',
    description: '1 Grey Goose 750ml, 4 gelos saborizados e 4 energéticos!',
    oldPrice: 174.28,
    price: 52.11,
    image: '/images/grey_goose.png',
    availableCombos: 2,
    category: 'after-timer',
  },
  {
    id: 'combo-red-label',
    name: 'Combo Red label',
    description: '1 Red Label 1L, 4 gelos saborizados e 4 energéticos!',
    oldPrice: 129.99,
    price: 44.9,
    image: '/images/red_label.png',
    availableCombos: 2,
    category: 'gerais',
  },
  {
    id: 'combo-beefeater',
    name: 'Combo Beefeater',
    description: '1 Beefeater 750ml, 4 gelos saborizados e 4 energéticos!',
    oldPrice: 133.5,
    price: 38.13,
    image: '/images/beefeater.png',
    availableCombos: 2,
    category: 'gerais',
  },
];

export const CUSTOMER_REVIEWS: CustomerReview[] = [
  {
    id: 'thales',
    author: 'Thales',
    rating: '5,0',
    comment:
      'Não demorou muito para chegar, veio muito bem embalado e protegido cada garrafa. Acabaram vazando um pouco, mas não é culpa do vendedor mas por causa como o produto foi transportado mas não afetou o produto. Estão lacradas com os lacres originais, produto original podem comprar.',
    image: '/images/review_thales.png',
  },
  {
    id: 'fernando',
    author: 'Fernando',
    rating: '5,0',
    comment:
      'Sempre muito bem embalado e a entrega muito rápida. Produto original, podem comprar! Zé Delivery é confiança e qualidade!',
    image: '/images/review_fernando.png',
  },
  {
    id: 'ricardo',
    author: 'Ricardo',
    rating: '5,0',
    comment:
      'Gostei muito entrega rápida ameiii de mas voltarei a compra sem dúvidas! Recomendo muito!!! Chegou em menos de 20 min aqui em casa',
    image: '/images/review_ricardo.png',
  },
  {
    id: 'gustavo',
    author: 'Gustavo',
    rating: '5,0',
    comment:
      'Já comprei outras vezes com o Zé Delivery. Super recomendo! Preço fantástico! Envio rápido! Caixa super bem embalada e protegida! Uma ressalva tb para o entregador (ao menos esse), super cuidadoso, entrega em mãos, sem dano nenhum na caixa! Recomendo!',
    image: '/images/review_gustavo.png',
  },
  {
    id: 'karol',
    author: 'Karol',
    rating: '5,0',
    comment:
      'Sempre produtos originais, com selo e lacrados. Zé Delivery a melhor loja de bebidas da internet!!! Já comprei diversas vezes e garanto que os preços com os cupons ficam imbatíveis!!!',
    image: '/images/review_karol.png',
  },
  {
    id: 'marcos',
    author: 'Marcos',
    rating: '5,0',
    comment:
      'Maravilhoso e original, gostei bastante do produto e da entrega rápida do zé delivery!!',
    image: '/images/review_marcos.png',
  },
];

export const ACCOMPANIMENTS: AccompanimentOption[] = [
  {
    id: 'gelo-5kg',
    name: 'Saco de gelo 5kg',
    badgeText: 'Grátis no 1º pedido',
  },
  {
    id: 'carvao-3kg',
    name: 'Saco de carvão 3kg',
    badgeText: 'Grátis no 1º pedido',
  },
  {
    id: 'acendedor-carvao',
    name: 'Acendedor de carvão',
    badgeText: 'Grátis no 1º pedido',
  },
  {
    id: 'cooler-50l',
    name: 'Cooler isopor 50L',
    badgeText: 'Grátis no 1º pedido',
  },
];

export function formatBRL(value: number): string {
  return value.toLocaleString('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export function formatPhoneBR(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length === 0) return '';
  if (digits.length <= 2) return `(${digits}`;
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export function formatCPF(raw: string): string {
  const digits = raw.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 3) return digits;
  if (digits.length <= 6) return `${digits.slice(0, 3)}.${digits.slice(3)}`;
  if (digits.length <= 9) return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6)}`;
  return `${digits.slice(0, 3)}.${digits.slice(3, 6)}.${digits.slice(6, 9)}-${digits.slice(9)}`;
}

export function isValidCPF(cpf: string): boolean {
  const digits = cpf.replace(/\D/g, '');
  if (digits.length !== 11 || /^(\d)\1{10}$/.test(digits)) return false;
  let sum = 0;
  for (let i = 0; i < 9; i++) sum += parseInt(digits[i], 10) * (10 - i);
  let rev = 11 - (sum % 11);
  if (rev === 10 || rev === 11) rev = 0;
  if (rev !== parseInt(digits[9], 10)) return false;
  sum = 0;
  for (let i = 0; i < 10; i++) sum += parseInt(digits[i], 10) * (11 - i);
  rev = 11 - (sum % 11);
  if (rev === 10 || rev === 11) rev = 0;
  return rev === parseInt(digits[10], 10);
}

const KNOWN_CEPS: Record<string, { street: string; neighborhood: string; cityState: string }> = {
  '01153000': {
    street: 'Rua Vitorino Carmilo',
    neighborhood: 'Barra Funda',
    cityState: 'SP/São Paulo',
  },
  '65010000': {
    street: 'Rua Grande',
    neighborhood: 'Centro',
    cityState: 'MA/São Luís',
  },
  '65075441': {
    street: 'Avenida dos Holandeses',
    neighborhood: 'Calhau',
    cityState: 'MA/São Luís',
  },
};

export async function lookupCep(rawCep: string): Promise<{
  street: string;
  neighborhood: string;
  cityState: string;
} | null> {
  const digits = rawCep.replace(/\D/g, '');
  if (digits.length !== 8) return null;

  if (KNOWN_CEPS[digits]) {
    return KNOWN_CEPS[digits];
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    const res = await fetch(`https://viacep.com.br/ws/${digits}/json/`, {
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = await res.json();
    if (data.erro) return null;
    return {
      street: data.logradouro || '',
      neighborhood: data.bairro || '',
      cityState: data.uf && data.localidade ? `${data.uf}/${data.localidade}` : '',
    };
  } catch {
    return null;
  }
}
