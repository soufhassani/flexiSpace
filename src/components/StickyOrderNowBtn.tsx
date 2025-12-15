import React from "react";
import { formatPrice, PRICE_MAD, PRICE_OLD_MAD } from "../constants";

interface SpecsSectionProps {
  onPurchase: () => void;
}

const StickyOrderNowBtn = ({ onPurchase }: SpecsSectionProps) => {
  return (
    <div className="sticky bottom-4 left-0 right-0 px-4 sm:px-6 lg:px-8 z-40">
      <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-2xl border border-gray-100 flex items-center justify-between px-5 py-3 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-wood-100 text-wood-800 flex items-center justify-center font-bold">
            MAD
          </div>
          <div>
            <div className="text-sm text-gray-500">مكتب فليكسي سبيس</div>
            <div className="flex gap-2 text-xl font-bold text-gray-900">
              <span className="text-xs text-gray-400 line-through md:text-sm">
                {formatPrice(PRICE_OLD_MAD)}
              </span>
              <span className="text-base md:text-xl">
                {formatPrice(PRICE_MAD)}
              </span>
            </div>
          </div>
        </div>
        <button
          onClick={onPurchase}
          className="cursor-pointer bg-wood-800 text-white text-xs md:text-base px-5 py-3 rounded-xl font-semibold hover:bg-wood-900 transition-all shadow-md active:scale-[0.98]"
        >
          اطلب الآن
        </button>
      </div>
    </div>
  );
};

export default StickyOrderNowBtn;
