import { create } from "zustand";
import { PRODUCT_IMAGES } from "../constants";

type ModalState = {
  isOpen: boolean;
  setOpen: (open: boolean) => void;
};

export const useVideoModalStore = create<ModalState>((set, get) => ({
  isOpen: false,
  setOpen: (open) => set({ isOpen: open }),
}));
