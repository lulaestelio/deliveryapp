export interface ProductOffer {
  id: string;
  name: string;
  description: string;
  oldPrice: number;
  price: number;
  image: string;
  availableCombos: number;
  category: 'combos' | 'fardos' | 'featured' | 'after-timer' | 'gerais';
  isFeatured?: boolean;
  promoBadge?: string;
  promoNote?: string;
  promoHighlight?: string;
}

export interface CustomerReview {
  id: string;
  author: string;
  rating: string;
  comment: string;
  image: string;
}

export interface AccompanimentOption {
  id: string;
  name: string;
  badgeText: string;
}

export interface PersonalData {
  fullName: string;
  email: string;
  phone: string;
}

export interface DeliveryAddress {
  cep: string;
  cityState: string;
  street: string;
  number: string;
  neighborhood: string;
  complement: string;
}

export type DeliverySpeed = 'free' | 'fast';

export interface ScheduledDelivery {
  mode: 'now' | 'scheduled';
  day?: string;
  timeSlot?: string;
}

export interface OrderDraft {
  product: ProductOffer;
  quantity: number;
  accompaniments: Record<string, number>;
  detailNote: string;
  timing: ScheduledDelivery;
}
