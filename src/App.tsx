/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useState } from 'react';
import { CheckoutView } from './components/CheckoutView';
import { DeliveryTimingModal } from './components/DeliveryTimingModal';
import { ProductDetailView } from './components/ProductDetailView';
import { StorefrontView } from './components/StorefrontView';
import { OrderDraft, ProductOffer, ScheduledDelivery } from './types/store';

type AppView = 'store' | 'product' | 'checkout';

interface PendingSelection {
  quantity: number;
  accompaniments: Record<string, number>;
  detailNote: string;
}

export default function App() {
  const [view, setView] = useState<AppView>('store');
  const [selectedProduct, setSelectedProduct] = useState<ProductOffer | null>(null);
  const [pendingSelection, setPendingSelection] = useState<PendingSelection | null>(null);
  const [deliveryModalOpen, setDeliveryModalOpen] = useState(false);
  const [orderDraft, setOrderDraft] = useState<OrderDraft | null>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  }, [view]);

  const handleSelectProduct = (product: ProductOffer) => {
    setSelectedProduct(product);
    setPendingSelection(null);
    setView('product');
  };

  const handleRequestCheckout = (payload: PendingSelection) => {
    setPendingSelection(payload);
    setDeliveryModalOpen(true);
  };

  const handleSelectTiming = (timing: ScheduledDelivery) => {
    if (!selectedProduct || !pendingSelection) return;
    setOrderDraft({
      product: selectedProduct,
      quantity: pendingSelection.quantity,
      accompaniments: pendingSelection.accompaniments,
      detailNote: pendingSelection.detailNote,
      timing,
    });
    setDeliveryModalOpen(false);
    setView('checkout');
  };

  const handleUpdateCheckoutQuantity = (quantity: number) => {
    setOrderDraft((prev) => (prev ? { ...prev, quantity } : prev));
  };

  const handleFinishOrder = () => {
    setOrderDraft(null);
    setPendingSelection(null);
    setSelectedProduct(null);
    setView('store');
  };

  return (
    <>
      {view === 'store' && <StorefrontView onSelectProduct={handleSelectProduct} />}

      {view === 'product' && selectedProduct && (
        <ProductDetailView
          product={selectedProduct}
          onBack={() => setView('store')}
          onRequestCheckout={handleRequestCheckout}
        />
      )}

      {view === 'checkout' && orderDraft && (
        <CheckoutView
          orderDraft={orderDraft}
          onUpdateQuantity={handleUpdateCheckoutQuantity}
          onBackToProduct={() => setView('product')}
          onFinishOrder={handleFinishOrder}
        />
      )}

      <DeliveryTimingModal
        isOpen={deliveryModalOpen}
        onClose={() => setDeliveryModalOpen(false)}
        onSelectTiming={handleSelectTiming}
      />
    </>
  );
}
