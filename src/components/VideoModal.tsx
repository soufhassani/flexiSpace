import React, { useEffect, useRef } from "react";
import flexispaceVideo from "../assets/video/flexispace.mp4";
import { X } from "lucide-react";
import { useVideoModalStore } from "../store/videoModalStore";

const VideoModal: React.FC = () => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const modalContainer = useRef<HTMLDivElement>(null);

  const isOpen = useVideoModalStore((state) => state.isOpen);
  const setOpen = useVideoModalStore((state) => state.setOpen);

  const handleClose = (e) => {
    console.log("e: ", e);
    e.stopPropagation();
    const element = e.target;

    const isCloseButton = element.closest("[data-type='close-button']");

    if (isCloseButton) return setOpen(false);
    if (element !== modalContainer.current) return;

    setOpen(false);
  };

  useEffect(() => {
    const video = videoRef.current;
    if (!isOpen && video) {
      video.pause();
      video.currentTime = 0;
    }
  }, [isOpen]);

  useEffect(() => {
    const handleKeyUp = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key !== "Escape") return;
      setOpen(false);
      console.log("Escape key pressed, closing modal");
    };
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, [isOpen, setOpen]);

  const handleCloseOnKey = (e: React.KeyboardEvent) => {
    if (e.key !== "Escape") return;
    setOpen(false);
  };

  if (!isOpen) return null;

  return (
    <div
      onClick={handleClose}
      onKeyUp={handleCloseOnKey}
      ref={modalContainer}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
    >
      <div className="relative w-full max-w-4xl overflow-hidden rounded-2xl bg-white shadow-2xl">
        <button
          onClick={handleClose}
          className="absolute left-3 top-3 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-gray-700 shadow hover:bg-white transition z-20 cursor-pointer"
          aria-label="إغلاق الفيديو"
          data-type="close-button"
        >
          <X size={20} />
        </button>
        <div className="bg-black">
          <video
            ref={videoRef}
            className="h-full max-h-[75vh] w-full"
            controls
            autoPlay
          >
            <source src={flexispaceVideo} type="video/mp4" />
            متصفحك لا يدعم تشغيل الفيديو.
          </video>
        </div>
      </div>
    </div>
  );
};

export default VideoModal;
