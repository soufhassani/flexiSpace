import { create } from "zustand";
import { PRODUCT_IMAGES } from "../constants";

type GalleryState = {
  images: string[];
  activeIndex: number;
  isModalOpen: boolean;
  setActiveIndex: (index: number) => void;
  openModal: (index?: number) => void;
  closeModal: () => void;
};

export const useGalleryStore = create<GalleryState>((set, get) => ({
  images: PRODUCT_IMAGES,
  activeIndex: 0,
  isModalOpen: false,
  setActiveIndex: (index) => set({ activeIndex: index }),
  openModal: (index) =>
    set({
      isModalOpen: true,
      activeIndex: typeof index === "number" ? index : get().activeIndex,
    }),
  closeModal: () => set({ isModalOpen: false }),
}));
