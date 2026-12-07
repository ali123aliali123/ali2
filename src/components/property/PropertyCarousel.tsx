import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { cn } from "@/lib/cn";
import type { Property } from "@/data/properties";
import { PropertyCard } from "./PropertyCard";

/**
 * Editorial film-strip carousel: a wide card followed by portrait cards.
 * Native scrolling provides touch swipe and momentum, pointer events add mouse
 * drag, and the arrow buttons advance one card at a time.
 */
export function PropertyCarousel({ properties }: { properties: Property[] }) {
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const cardRefs = useRef<Array<HTMLDivElement | null>>([]);
  const drag = useRef({ active: false, startX: 0, startScroll: 0, moved: 0 });

  const [index, setIndex] = useState(0);
  const [bounds, setBounds] = useState({ start: true, end: false });

  const updateIndex = useCallback(() => {
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const left = scroller.scrollLeft;
    let nearest = 0;
    let smallest = Number.POSITIVE_INFINITY;
    cardRefs.current.forEach((card, i) => {
      if (!card) return;
      const distance = Math.abs(card.offsetLeft - left);
      if (distance < smallest) {
        smallest = distance;
        nearest = i;
      }
    });
    setIndex(nearest);
    setBounds({
      start: left <= 4,
      end: left + scroller.clientWidth >= scroller.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateIndex();
    window.addEventListener("resize", updateIndex);
    return () => window.removeEventListener("resize", updateIndex);
  }, [updateIndex]);

  const scrollToCard = (target: number) => {
    const card = cardRefs.current[target];
    const scroller = scrollerRef.current;
    if (!card || !scroller) return;
    scroller.scrollTo({ left: card.offsetLeft, behavior: "smooth" });
  };

  const onPointerDown = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === "touch") return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    drag.current = { active: true, startX: event.clientX, startScroll: scroller.scrollLeft, moved: 0 };
    scroller.setPointerCapture(event.pointerId);
  };

  const onPointerMove = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    const scroller = scrollerRef.current;
    if (!scroller) return;
    const delta = event.clientX - drag.current.startX;
    drag.current.moved = Math.max(drag.current.moved, Math.abs(delta));
    scroller.scrollLeft = drag.current.startScroll - delta;
  };

  const endDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!drag.current.active) return;
    drag.current.active = false;
    const scroller = scrollerRef.current;
    if (scroller && scroller.hasPointerCapture(event.pointerId)) {
      scroller.releasePointerCapture(event.pointerId);
    }
  };

  const onClickCapture = (event: React.MouseEvent<HTMLDivElement>) => {
    if (drag.current.moved > 8) {
      event.preventDefault();
      event.stopPropagation();
      drag.current.moved = 0;
    }
  };

  const arrowClass =
    "absolute top-1/2 z-20 hidden h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-navy/10 bg-white/95 text-navy shadow-[0_6px_24px_rgba(10,17,40,0.12)] transition-all duration-300 hover:bg-navy hover:text-ivory disabled:pointer-events-none disabled:opacity-0 md:flex";

  return (
    <div className="relative">
      <div
        ref={scrollerRef}
        onScroll={updateIndex}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClickCapture={onClickCapture}
        className="no-scrollbar relative flex snap-x snap-mandatory gap-3 overflow-x-auto pb-1 sm:gap-4"
        style={{ cursor: "grab", scrollBehavior: "smooth" }}
        role="region"
        aria-label="Featured properties"
      >
        {properties.map((property, i) => {
          const large = i % 4 === 0;
          return (
            <div
              key={property.id}
              ref={(node) => {
                cardRefs.current[i] = node;
              }}
              className={cn(
                "shrink-0 snap-start",
                large ? "w-[82%] sm:w-[54%] lg:w-[38.5%]" : "w-[82%] sm:w-[34%] lg:w-[21.5%]"
              )}
            >
              <PropertyCard property={property} emphasis={large} />
            </div>
          );
        })}
      </div>

      <button
        type="button"
        onClick={() => scrollToCard(Math.max(index - 1, 0))}
        disabled={bounds.start}
        aria-label="Previous properties"
        className={cn(arrowClass, "-left-3 lg:-left-5")}
      >
        <ArrowLeft className="h-4 w-4" aria-hidden="true" />
      </button>
      <button
        type="button"
        onClick={() => scrollToCard(Math.min(index + 1, properties.length - 1))}
        disabled={bounds.end}
        aria-label="Next properties"
        className={cn(arrowClass, "-right-3 lg:-right-5")}
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
      </button>

      <p className="mt-6 font-mono text-[11px] uppercase tracking-[0.24em] text-navy/40">
        {String(index + 1).padStart(2, "0")} / {String(properties.length).padStart(2, "0")}
      </p>
    </div>
  );
}
