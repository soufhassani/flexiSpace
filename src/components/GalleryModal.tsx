import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, EffectFade } from "swiper/modules";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { useGalleryStore } from "../store/galleryStore";
import { cn } from "../lib/utils";

const navButtonClasses =
  "pointer-events-auto cursor-pointer inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/75 text-white shadow-lg ring-1 ring-white/20 backdrop-blur hover:bg-black/85 transition-all";

const GalleryModal: React.FC = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [mainSwiper, setMainSwiper] = useState<any>(null);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const images = useGalleryStore((state) => state.images);
  const isModalOpen = useGalleryStore((state) => state.isModalOpen);
  const activeIndex = useGalleryStore((state) => state.activeIndex);
  const setActiveIndex = useGalleryStore((state) => state.setActiveIndex);
  const closeModal = useGalleryStore((state) => state.closeModal);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeModal();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [closeModal]);

  useEffect(() => {
    if (!mainSwiper) return;
    if (mainSwiper.realIndex !== activeIndex) {
      mainSwiper.slideToLoop(activeIndex);
    }
    if (thumbsSwiper && !thumbsSwiper.destroyed) {
      thumbsSwiper.slideTo(activeIndex);
    }
  }, [activeIndex, mainSwiper, thumbsSwiper]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  if (!isModalOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-black/80 backdrop-blur-md px-3 py-4 sm:px-4 sm:py-6"
      onClick={closeModal}
    >
      <div
        className="relative w-full max-w-full sm:max-w-5xl lg:max-w-6xl"
        onClick={(event) => event.stopPropagation()}
      >
        <button
          onClick={closeModal}
          className="absolute right-0 -top-12 md:-top-12 md:right-0 flex items-center justify-center w-10 h-10 rounded-full bg-white text-wood-800 shadow-lg ring-1 ring-black/10 hover:shadow-xl transition cursor-pointer"
          aria-label="Close gallery"
        >
          <X size={20} />
        </button>

        <Swiper
          initialSlide={activeIndex}
          loop={true}
          navigation={{
            prevEl: prevRef.current,
            nextEl: nextRef.current,
          }}
          effect={"fade"}
          fadeEffect={{ crossFade: true }}
          modules={[Navigation, EffectFade, Thumbs, FreeMode]}
          onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
          onBeforeInit={(swiper) => {
            if (typeof swiper.params.navigation !== "boolean") {
              swiper.params.navigation.prevEl = prevRef.current;
              swiper.params.navigation.nextEl = nextRef.current;
            }
          }}
          onSwiper={(swiper) => {
            setTimeout(() => {
              swiper.navigation.destroy();
              swiper.navigation.init();
              swiper.navigation.update();
            });
            setMainSwiper(swiper);
          }}
          thumbs={{
            swiper:
              thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
          }}
          className="w-full"
        >
          {images.map((img, idx) => (
            <SwiperSlide key={idx}>
              <div
                className={
                  "relative w-full aspect-[4/3] sm:aspect-[16/10] md:aspect-[16/9] max-h-[70vh] bg-black rounded-xl sm:rounded-2xl overflow-hidden cursor-zoom-in"
                }
                onMouseMove={handleMouseMove}
                onMouseEnter={() => setIsHovering(true)}
                onMouseLeave={() => setIsHovering(false)}
              >
                  <img
                    src={img}
                    alt={`Gallery image ${idx + 1}`}
                    className={cn(
                      "w-full h-full transition-transform duration-300 ease-out",
                      idx === images.length - 1 ? "object-contain" : "object-cover"
                    )}
                    style={{
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: isHovering ? "scale(1.15)" : "scale(1)",
                    }}
                  />
              </div>
            </SwiperSlide>
          ))}
        </Swiper>

        <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-2 sm:px-3 z-10">
          <button
            ref={prevRef}
            className={cn(navButtonClasses, "hover:-translate-x-0.5")}
            aria-label="Previous slide"
          >
            <ChevronRight size={22} />
          </button>
          <button
            ref={nextRef}
            className={cn(navButtonClasses, "hover:translate-x-0.5")}
            aria-label="Next slide"
          >
            <ChevronLeft size={22} />
          </button>
        </div>

        {/* Thumbnails */}
        <div className="mt-4 sm:mt-6 flex justify-center">
          <Swiper
            onSwiper={setThumbsSwiper}
            slidesPerView="auto"
            spaceBetween={12}
            freeMode={true}
            watchSlidesProgress={true}
            loop={false}
            modules={[FreeMode, Navigation, Thumbs]}
            className="max-w-full sm:max-w-5xl"
            breakpoints={{
              640: { spaceBetween: 14 },
              1024: { spaceBetween: 14 },
            }}
          >
            {images.map((img, idx) => (
              <SwiperSlide key={idx} className="!w-20 sm:!w-24">
                <div
                  className={cn(
                    "h-16 sm:h-20 w-full overflow-hidden rounded-lg sm:rounded-xl border-2 transition-all",
                    activeIndex === idx
                      ? "border-wood-600 ring-2 ring-wood-200 ring-offset-2"
                      : "border-transparent opacity-70 hover:opacity-100"
                  )}
                >
                  <img
                    src={img}
                    alt={`Thumbnail ${idx + 1}`}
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
