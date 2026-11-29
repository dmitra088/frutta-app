import { create } from 'zustand';

export type ToastTone = 'success' | 'error' | 'info';

export type ToastMessage = {
  id: number;
  message: string;
  tone: ToastTone;
};

type ToastState = {
  current: ToastMessage | null;
  show: (message: string, tone?: ToastTone) => void;
  dismiss: (id: number) => void;
};

let nextToastId = 1;

export const useToastStore = create<ToastState>()((set) => ({
  current: null,
  show: (message, tone = 'info') => {
    nextToastId += 1;
    set({ current: { id: nextToastId, message, tone } });
  },
  dismiss: (id) => set((state) => (state.current?.id === id ? { current: null } : state)),
}));

export const toast = {
  show: (message: string, tone?: ToastTone) => useToastStore.getState().show(message, tone),
  success: (message: string) => useToastStore.getState().show(message, 'success'),
  error: (message: string) => useToastStore.getState().show(message, 'error'),
};
