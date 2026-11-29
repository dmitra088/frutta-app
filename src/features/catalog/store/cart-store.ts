import { create } from 'zustand';
import { useShallow } from 'zustand/react/shallow';

import { roundCurrency } from '@/lib/format/currency';
import { registerStoreReset } from '@/lib/store/reset-registry';

import type { CartItemInput, CartLine } from '../types';

type CartState = {
  lines: Record<string, CartLine>;
  add: (item: CartItemInput) => void;
  increment: (itemId: string) => void;
  decrement: (itemId: string) => void;
  clear: () => void;
};

function withoutLine(lines: Record<string, CartLine>, itemId: string) {
  return Object.fromEntries(Object.entries(lines).filter(([id]) => id !== itemId));
}

export const useCartStore = create<CartState>()((set) => ({
  lines: {},
  add: (item) =>
    set((state) => {
      const quantity = (state.lines[item.itemId]?.quantity ?? 0) + 1;
      return { lines: { ...state.lines, [item.itemId]: { ...item, quantity } } };
    }),
  increment: (itemId) =>
    set((state) => {
      const line = state.lines[itemId];
      if (!line) {
        return state;
      }
      return { lines: { ...state.lines, [itemId]: { ...line, quantity: line.quantity + 1 } } };
    }),
  decrement: (itemId) =>
    set((state) => {
      const line = state.lines[itemId];
      if (!line) {
        return state;
      }
      if (line.quantity <= 1) {
        return { lines: withoutLine(state.lines, itemId) };
      }
      return { lines: { ...state.lines, [itemId]: { ...line, quantity: line.quantity - 1 } } };
    }),
  clear: () => set({ lines: {} }),
}));

registerStoreReset(() => useCartStore.getState().clear());

export function useCartLines() {
  return useCartStore(useShallow((state) => Object.values(state.lines)));
}

export function useCartQuantity(itemId: string) {
  return useCartStore((state) => state.lines[itemId]?.quantity ?? 0);
}

export function useCartSummary() {
  return useCartStore(
    useShallow((state) => {
      const lines = Object.values(state.lines);
      return {
        count: lines.reduce((sum, line) => sum + line.quantity, 0),
        total: roundCurrency(lines.reduce((sum, line) => sum + line.quantity * line.unitPrice, 0)),
      };
    }),
  );
}

export function useCartActions() {
  return useCartStore(
    useShallow((state) => ({
      add: state.add,
      increment: state.increment,
      decrement: state.decrement,
      clear: state.clear,
    })),
  );
}
