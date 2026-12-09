"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image, { type StaticImageData } from "next/image";
import { AnimatePresence, MotionConfig, motion } from "motion/react";
import { ChevronLeft, ChevronRight, Images, X } from "lucide-react";

type Photo = { src: StaticImageData; alt: string };

// Opens a full-screen photo viewer, either from thumbnails or from one
// "Preview" button. Close with the X, Esc or a click on the dark background;
// arrow keys move between photos.
export function PhotoGallery({
  photos,
  variant = "thumbnails",
}: {
  photos: readonly Photo[];
  variant?: "thumbnails" | "button";
}) {
  const [open, setOpen] = useState<number | null>(null);
  const triggerRef = useRef<HTMLButtonElement | null>(null);
  const closeRef = useRef<HTMLButtonElement>(null);

  const close = () => {
    setOpen(null);
    triggerRef.current?.focus();
  };

  const step = (by: number) => {
    setOpen((current) =>
      current === null ? null : (current + by + photos.length) % photos.length
    );
  };

  const isOpen = open !== null;
  const count = photos.length;

  useEffect(() => {
    if (!isOpen) return;
    closeRef.current?.focus();
    const move = (by: number) =>
      setOpen((current) => (current === null ? null : (current + by + count) % count));
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(null);
        triggerRef.current?.focus();
      }
      if (event.key === "ArrowRight") move(1);
      if (event.key === "ArrowLeft") move(-1);
    };
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, count]);

  const current = open === null ? null : photos[open];
  const hasMany = photos.length > 1;

  return (
    <MotionConfig reducedMotion="user">
      {variant === "button" ? (
        <button
          type="button"
          onClick={(event) => {
            triggerRef.current = event.currentTarget;
            setOpen(0);
          }}
          aria-label={`Preview ${photos.length} photos`}
          className="mt-6 inline-flex cursor-pointer items-center gap-2 rounded-full bg-black/50 px-4 py-2 text-sm font-medium text-white backdrop-blur-sm transition-colors hover:bg-black/70"
        >
          <Images className="size-4" aria-hidden="true" />
          Preview
        </button>
      ) : (
      <div className="mt-5 grid max-w-md grid-cols-2 gap-3">
        {photos.map((photo, index) => (
          <button
            key={photo.alt}
            type="button"
            onClick={(event) => {
              triggerRef.current = event.currentTarget;
              setOpen(index);
            }}
            aria-label={`View photo: ${photo.alt}`}
            className="group cursor-zoom-in overflow-hidden rounded-2xl"
          >
            <Image
              src={photo.src}
              alt={photo.alt}
              sizes="(max-width: 768px) 50vw, 224px"
              className="aspect-[3/4] h-auto w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
          </button>
        ))}
      </div>
      )}

      {typeof document !== "undefined" &&
        createPortal(
          <AnimatePresence>
            {current && (
              <motion.div
                key="viewer"
                role="dialog"
                aria-modal="true"
                aria-label={current.alt}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={(event) => {
                  if (event.target === event.currentTarget) close();
                }}
                className="fixed inset-0 z-[100] grid place-items-center bg-black/90 p-4 backdrop-blur-sm sm:p-10"
              >
                <button
                  ref={closeRef}
                  type="button"
                  onClick={close}
                  aria-label="Close photo"
                  className="absolute top-4 right-4 grid size-10 cursor-pointer place-items-center rounded-full bg-white/90 text-black transition hover:bg-white"
                >
                  <X className="size-5" aria-hidden="true" />
                </button>

                <motion.div
                  key={open}
                  initial={{ opacity: 0, scale: 0.97 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ duration: 0.25 }}
                  className="pointer-events-none"
                >
                  <Image
                    src={current.src}
                    alt={current.alt}
                    sizes="100vw"
                    className="pointer-events-auto h-auto max-h-[85svh] w-auto max-w-full rounded-xl object-contain"
                  />
                </motion.div>

                {hasMany && (
                  <>
                    <button
                      type="button"
                      onClick={() => step(-1)}
                      aria-label="Previous photo"
                      className="absolute top-1/2 left-3 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-black transition hover:bg-white sm:left-6"
                    >
                      <ChevronLeft className="size-5" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => step(1)}
                      aria-label="Next photo"
                      className="absolute top-1/2 right-3 grid size-10 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-white/90 text-black transition hover:bg-white sm:right-6"
                    >
                      <ChevronRight className="size-5" aria-hidden="true" />
                    </button>
                    <p className="absolute bottom-4 left-1/2 -translate-x-1/2 text-sm text-white/70">
                      {(open ?? 0) + 1} / {photos.length}
                    </p>
                  </>
                )}
              </motion.div>
            )}
          </AnimatePresence>,
          document.body
        )}
    </MotionConfig>
  );
}
