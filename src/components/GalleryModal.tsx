import React, { useEffect, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, EffectFade } from "swiper/modules";
import { X } from "lucide-react";

type GalleryModalProps = {
  images: string[];
  initialIndex: number;
  onClose: () => void;
  onSlideChange?: (index: number) => void;
};

const GalleryModal: React.FC<GalleryModalProps> = ({
  images,
  initialIndex,
  onClose,
  onSlideChange,
}) => {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [activeIndex, setActiveIndex] = useState(initialIndex);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  useEffect(() => {
    onSlideChange?.(activeIndex);
  }, [activeIndex, onSlideChange]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 backdrop-blur-md px-4 py-8"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-6xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute -top-12 right-0 flex items-center justify-center w-10 h-10 rounded-full bg-white text-wood-800 shadow-lg ring-1 ring-black/10 hover:shadow-xl transition"
          aria-label="Close gallery"
        >
          <X size={20} />
        </button>

        <Swiper
          initialSlide={initialIndex}
          loop={true}
          navigation={true}
          effect={"fade"}
          fadeEffect={{ crossFade: true }}
          modules={[Navigation, EffectFade, Thumbs, FreeMode]}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          thumbs={{
            swiper: thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
          className="w-full"
        >
          {images.map((img, idx) => (
            <SwiperSlide key={idx}>
              <div
                className="relative w-full aspect-[4/3] lg:aspect-[16/9] bg-black rounded-2xl overflow-hidden cursor-zoom-in"
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                <img
                  src={img}
                  alt={`عرض فليكسي ديسك ${idx + 1}`}
                  className="w-full h-full object-contain transition-transform duration-300 ease-out"
                  style={{
                    transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                    transform: isHovering ? "scale(1.15)" : "scale(1)",
                  }}
                />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        {/* Thumbnails */}
        <div className="mt-6">
          <Swiper
            onSwiper={setThumbsSwiper}
            slidesPerView={5}
            spaceBetween={12}
            freeMode={true}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            breakpoints={{
              640: { slidesPerView: 6 },
              1024: { slidesPerView: 8 },
            }}
          >
            {images.map((img, idx) => (
              <SwiperSlide key={idx} className="!w-24">
                <div
                  className={`h-20 w-full overflow-hidden rounded-xl border-2 transition-all ${
                    activeIndex === idx
                      ? "border-wood-600 ring-2 ring-wood-200 ring-offset-2"
                      : "border-transparent opacity-70 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`مُصغّر ${idx + 1}`}
                    className="h-full w-full object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </div>
  );
};

export default GalleryModal;
