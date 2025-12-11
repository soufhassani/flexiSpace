import React from "react";

interface StickyCTAProps {
  onPurchase: () => void;
  isDrawerOpen: boolean;
}

const StickyCTA: React.FC<StickyCTAProps> = ({ onPurchase, isDrawerOpen }) => {
  if (isDrawerOpen) return null;

  return (
    <div className="fixed bottom-4 left-0 right-0 px-4 sm:px-6 lg:px-8 z-40">
      <div className="max-w-3xl mx-auto bg-white shadow-2xl rounded-2xl border border-gray-100 flex items-center justify-between px-5 py-3 gap-4">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-wood-100 text-wood-800 flex items-center justify-center font-bold">
            $
          </div>
          <div>
            <div className="text-sm text-gray-500">FlexiSpace Desk</div>
            <div className="text-xl font-bold text-gray-900">299$</div>
          </div>
        </div>
        <button
          onClick={onPurchase}
          className="bg-wood-800 text-white px-5 py-3 rounded-xl font-semibold hover:bg-wood-900 transition-all shadow-md active:scale-[0.98]"
        >
          Order now
        </button>
      </div>
    </div>
  );
};

export default StickyCTA;
