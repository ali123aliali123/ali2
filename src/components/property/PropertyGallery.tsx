import { useCallback, useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, Expand, X } from "lucide-react";
import { cn } from "@/lib/cn";
import type { PropertyImage } from "@/data/properties";

export function PropertyGallery({ images, name }: { images: PropertyImage[]; name: string }) {
  const [active, setActive] = useState(0);
  const [open, setOpen] = useState(false);

  const go = useCallback(
    (direction: number) => {
      setActive((current) => (current + direction + images.length) % images.length);
    },
    [images.length]
  );

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") setOpen(false);
      if (event.key === "ArrowRight") go(1);
      if (event.key === "ArrowLeft") go(-1);
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, go]);

  return (
    <div>
      <div className="relative overflow-hidden rounded-[20px] bg-navy">
        <img
          src={images[active].src}
          alt={images[active].alt}
          width={1500}
          height={938}
          className="aspect-[16/10] w-full object-cover"
        />
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="absolute bottom-4 right-4 inline-flex items-center gap-2 rounded-full border border-white/40 bg-navy/40 px-4 py-2 text-[11.5px] font-medium text-white backdrop-blur-sm transition-colors hover:bg-navy/70"
        >
          <Expand className="h-3.5 w-3.5" aria-hidden="true" />
          View all {images.length} photos
        </button>
      </div>

      <div className="mt-3 grid grid-cols-4 gap-2.5 sm:gap-3">
        {images.map((image, index) => (
          <button
            key={image.src}
            type="button"
            onClick={() => setActive(index)}
            aria-label={`Show photo ${index + 1} of ${images.length}`}
            aria-pressed={index === active}
            className={cn(
              "overflow-hidden rounded-[12px] transition-all duration-300",
              index === active ? "ring-2 ring-champagne ring-offset-2 ring-offset-ivory" : "opacity-75 hover:opacity-100"
            )}
          >
            <img
              src={image.src}
              alt=""
              loading="lazy"
              decoding="async"
              className="aspect-[4/3] w-full object-cover"
            />
          </button>
        ))}
      </div>

      {open ? (
        <div
          className="fixed inset-0 z-[80] flex flex-col bg-navy/96 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={`${name} photo viewer`}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setOpen(false);
          }}
        >
          <div className="flex items-center justify-between px-5 py-4 text-ivory/80">
            <p className="font-mono text-[11px] uppercase tracking-[0.22em]">
              {String(active + 1).padStart(2, "0")} / {String(images.length).padStart(2, "0")}
            </p>
            <button
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close gallery"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-white/25 text-white transition-colors hover:bg-white hover:text-navy"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          <div className="relative flex flex-1 items-center justify-center px-4 pb-8">
            <img
              src={images[active].src}
              alt={images[active].alt}
              className="max-h-full max-w-full rounded-[10px] object-contain"
            />
            <button
              type="button"
              onClick={() => go(-1)}
              aria-label="Previous photo"
              className="absolute left-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy transition-colors hover:bg-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => go(1)}
              aria-label="Next photo"
              className="absolute right-3 flex h-11 w-11 items-center justify-center rounded-full bg-white/90 text-navy transition-colors hover:bg-white"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : null}
    </div>
  );
}
