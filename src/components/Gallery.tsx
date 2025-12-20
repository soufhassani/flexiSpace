import React, { useEffect, useRef, useState } from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Navigation, Thumbs, EffectFade } from "swiper/modules";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useGalleryStore } from "../store/galleryStore";
import { cn } from "../lib/utils";

// Since we cannot import CSS in this environment, it is loaded in index.html

const navButtonClasses =
  "pointer-events-auto cursor-pointer inline-flex items-center justify-center w-10 h-10 md:w-12 md:h-12 rounded-full bg-black/75 text-white shadow-lg ring-1 ring-white/20 backdrop-blur hover:bg-black/85 transition-all";

const Gallery: React.FC = () => {
  const [thumbsSwiper, setThumbsSwiper] = useState<any>(null);
  const [mainSwiper, setMainSwiper] = useState<any>(null);
  const [zoomOrigin, setZoomOrigin] = useState({ x: 50, y: 50 });
  const [isHovering, setIsHovering] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const prevRef = useRef<HTMLButtonElement | null>(null);
  const nextRef = useRef<HTMLButtonElement | null>(null);
  const images = useGalleryStore((state) => state.images);
  const activeIndex = useGalleryStore((state) => state.activeIndex);
  const setActiveIndex = useGalleryStore((state) => state.setActiveIndex);
  const openModal = useGalleryStore((state) => state.openModal);

  useEffect(() => {
    const media = window.matchMedia("(max-width: 768px)");
    const handler = (event: MediaQueryListEvent | MediaQueryList) =>
      setIsMobile(event.matches);
    handler(media);
    media.addEventListener("change", handler as EventListener);
    return () => media.removeEventListener("change", handler as EventListener);
  }, []);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;
    setZoomOrigin({ x, y });
  };

  useEffect(() => {
    if (!mainSwiper) return;
    if (mainSwiper.realIndex !== activeIndex) {
      mainSwiper.slideToLoop(activeIndex);
    }
    if (thumbsSwiper && !thumbsSwiper.destroyed) {
      thumbsSwiper.slideTo(activeIndex, isMobile ? 300 : 0);
    }
  }, [activeIndex, mainSwiper, thumbsSwiper, isMobile]);

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-auto lg:h-[600px]">
        {/* Main Large Image Swiper */}
        <div className="lg:col-span-9 h-[320px] sm:h-[380px] lg:h-full relative overflow-hidden rounded-2xl group cursor-grab active:cursor-grabbing">
          <Swiper
            spaceBetween={10}
            navigation={{
              prevEl: prevRef.current,
              nextEl: nextRef.current,
            }}
            effect={"fade"}
            fadeEffect={{ crossFade: true }}
            loop={true}
            thumbs={{
              swiper:
                thumbsSwiper && !thumbsSwiper.destroyed ? thumbsSwiper : null,
            }}
            modules={[FreeMode, Navigation, Thumbs, EffectFade]}
            onBeforeInit={(swiper) => {
              if (typeof swiper.params.navigation !== "boolean") {
                swiper.params.navigation.prevEl = prevRef.current;
                swiper.params.navigation.nextEl = nextRef.current;
              }
            }}
            onSwiper={(swiper) => {
              // Ensure navigation elements are set after refs are available
              setTimeout(() => {
                swiper.navigation.destroy();
                swiper.navigation.init();
                swiper.navigation.update();
              });
              setMainSwiper(swiper);
            }}
            onSlideChange={(swiper) => setActiveIndex(swiper.realIndex)}
            className="h-full w-full"
          >
            {images.map((img, idx) => (
              <SwiperSlide key={idx}>
                <div
                  className="relative h-full w-full overflow-hidden cursor-zoom-in"
                  onMouseMove={handleMouseMove}
                  onMouseEnter={() => setIsHovering(true)}
                  onMouseLeave={() => setIsHovering(false)}
                  onClick={() => openModal(activeIndex)}
                >
                  <img
                    src={img}
                    alt={`O1OñO U?U,USUŸO3US O_USO3UŸ ${idx + 1}`}
                    className={cn(
                      "w-full h-full transition-transform duration-300 ease-out",
                      idx === images.length - 1
                        ? "object-contain"
                        : "object-cover"
                    )}
                    style={{
                      transformOrigin: `${zoomOrigin.x}% ${zoomOrigin.y}%`,
                      transform: isHovering ? "scale(1.2)" : "scale(1)",
                    }}
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>

          {/* Custom Navigation */}
          <div className="pointer-events-none absolute inset-0 flex items-center justify-between px-3 sm:px-5 z-10">
            <button
              ref={prevRef}
              className={`${navButtonClasses} hover:-translate-x-0.5`}
              aria-label="Previous slide"
            >
              <ChevronRight size={22} />
            </button>
            <button
              ref={nextRef}
              className={`${navButtonClasses} hover:translate-x-0.5`}
              aria-label="Next slide"
            >
              <ChevronLeft size={22} />
            </button>
          </div>
        </div>

        {/* Thumbnails Swiper */}
        <div className=" lg:col-span-3 h-full lg:h-full w-full">
          <Swiper
            onSwiper={setThumbsSwiper}
            spaceBetween={isMobile ? 10 : 12}
            slidesPerView={isMobile ? 6 : 4}
            freeMode={!isMobile}
            centeredSlides={isMobile}
            centeredSlidesBounds={isMobile}
            watchSlidesProgress={true}
            modules={[FreeMode, Navigation, Thumbs]}
            direction="horizontal"
            className="h-full w-full thumbs-gallery"
            nested
            touchStartPreventDefault={false}
            touchReleaseOnEdges
            style={{ touchAction: "pan-y" }}
            breakpoints={{
              300: {
                slidesPerView: 5,
                spaceBetween: 12,
              },
              768: {
                slidesPerView: 4,
                spaceBetween: 12,
                centeredSlides: false,
                centeredSlidesBounds: false,
                freeMode: true,
              },
              1024: {
                slidesPerView: 4,
                direction: "vertical",
                spaceBetween: 16,
                centeredSlides: false,
                centeredSlidesBounds: false,
                freeMode: true,
              },
            }}
          >
            {images.map((img, idx) => (
              <SwiperSlide
                key={idx}
                className="cursor-pointer rounded-xl overflow-hidden !h-16 flex-1"
              >
                <div
                  className={`w-full h-full rounded-xl overflow-hidden border-2 transition-all ${
                    activeIndex === idx
                      ? "border-wood-600 ring-2 ring-wood-200 ring-offset-2 opacity-100"
                      : "border-transparent opacity-60 hover:opacity-100"
                  }`}
                >
                  <img
                    src={img}
                    alt={`U.OæO§U ${idx + 1}`}
                    className="w-full h-full object-cover"
                  />
                </div>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>
    </>
  );
};

export default Gallery;
