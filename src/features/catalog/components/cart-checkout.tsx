import { useState } from 'react';

import { ConfirmDialog } from '@/components/ui';
import { formatAmount } from '@/lib/format/currency';

import { useCheckout } from '../hooks/use-checkout';
import { useCartSummary } from '../store/cart-store';
import { pluralize } from '../utils/pluralize';
import { CartBar } from './cart-bar';

export function CartCheckout() {
  const { count, total } = useCartSummary();
  const { placeOrder, isPending } = useCheckout();
  const [isConfirmVisible, setConfirmVisible] = useState(false);

  if (count === 0) {
    return null;
  }

  const itemsLabel = pluralize(count, 'item');
  const closeConfirm = () => setConfirmVisible(false);

  return (
    <>
      <CartBar itemsLabel={itemsLabel} total={total} onPlaceOrder={() => setConfirmVisible(true)} />
      <ConfirmDialog
        visible={isConfirmVisible}
        title="Place order?"
        message={`${itemsLabel} for ${formatAmount(total)} will be delivered to your saved address.`}
        confirmLabel="Place order"
        loading={isPending}
        onConfirm={() => placeOrder({ onSettled: closeConfirm })}
        onCancel={closeConfirm}
      />
    </>
  );
}
