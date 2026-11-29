import { useRouter } from 'expo-router';

import { usePlaceOrder } from '@/features/orders';
import { getErrorMessage } from '@/lib/api/api-error';
import { haptics } from '@/lib/haptics';
import { toast } from '@/lib/toast';

import { useCartActions, useCartLines } from '../store/cart-store';

type PlaceOrderOptions = {
  onSettled: () => void;
};

export function useCheckout() {
  const router = useRouter();
  const lines = useCartLines();
  const { clear } = useCartActions();
  const { mutate, isPending } = usePlaceOrder();

  const placeOrder = ({ onSettled }: PlaceOrderOptions) => {
    mutate(
      {
        items: lines.map(({ itemId, name, unitPrice, quantity }) => ({
          itemId,
          name,
          unitPrice,
          quantity,
        })),
      },
      {
        onSuccess: (order) => {
          clear();
          haptics.success();
          toast.success(`Order #${order.id} placed`);
          router.push({ pathname: '/order-status', params: { orderId: order.id } });
        },
        onError: (error) => {
          toast.error(getErrorMessage(error));
        },
        onSettled,
      },
    );
  };

  return { placeOrder, isPending };
}
