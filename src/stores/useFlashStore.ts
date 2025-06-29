import { create } from "zustand";

type FlashType = "success" | "error" | "info" | "warning";

interface FlashMessage {
  message: string;
  title?: string;
  type: FlashType;
}

interface FlashStore {
  flash: FlashMessage | null;
  setFlash: (type: FlashType, title: string, message: string) => void;
  clearFlash: () => void;
}

export const useFlashStore = create<FlashStore>((set) => ({
  flash: null,
  setFlash: (type, title, message) => set({ flash: { type, title, message } }),
  clearFlash: () => set({ flash: null }),
}));
