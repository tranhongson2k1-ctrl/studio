"use client";

import { MoveHorizontal } from "lucide-react";
import type { ReactNode } from "react";
import { Children, useEffect, useRef, useState } from "react";

export function MobileCarousel({ children, className = "", label }: { children: ReactNode; className?: string; label: string }) {
  const trackRef = useRef<HTMLDivElement>(null);
  const itemCount = Children.count(children);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;
    const cards = Array.from(track.children) as HTMLElement[];
    const visibility = new Map<Element, number>();
    cards.forEach((card, index) => { card.dataset.carouselActive = String(index === 0); });

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => visibility.set(entry.target, entry.intersectionRatio));
      let bestIndex = 0;
      let bestRatio = -1;
      cards.forEach((card, index) => {
        const ratio = visibility.get(card) || 0;
        if (ratio > bestRatio) {
          bestRatio = ratio;
          bestIndex = index;
        }
      });
      cards.forEach((card, index) => { card.dataset.carouselActive = String(index === bestIndex); });
      setActiveIndex(bestIndex);
    }, { root: track, threshold: [0.25, 0.5, 0.75, 1] });

    cards.forEach((card) => observer.observe(card));
    return () => {
      observer.disconnect();
      visibility.clear();
    };
  }, [children]);

  function scrollToSlide(index: number) {
    const track = trackRef.current;
    if (!track) return;
    const card = track.children[index] as HTMLElement | undefined;
    if (!card) return;
    card.scrollIntoView({ behavior: "smooth", inline: "center", block: "nearest" });
  }

  return (
    <div>
      {itemCount > 1 && (
        <div className="home-swipe-hint" aria-hidden="true">
          <MoveHorizontal size={15} />
          <span>Vuốt xem</span>
          <span className="ml-1 rounded-full border border-[#d8b766]/30 bg-[#d8b766]/10 px-2 py-0.5 font-mono text-[10px] text-[#f3d88e]">
            {String(activeIndex + 1).padStart(2, "0")} / {String(itemCount).padStart(2, "0")}
          </span>
        </div>
      )}
      <div ref={trackRef} className={`home-mobile-carousel ${className}`} role="region" aria-roledescription="carousel" aria-label={label}>
        {children}
      </div>
      {itemCount > 1 && (
        <div className="mt-2 flex items-center justify-center gap-1.5 lg:hidden" role="tablist" aria-label={`Chọn mục trong ${label}`}>
          {Array.from({ length: itemCount }).map((_, index) => {
            const active = index === activeIndex;
            return (
              <button
                key={index}
                type="button"
                role="tab"
                aria-selected={active}
                aria-label={`Mục ${index + 1}`}
                onClick={() => scrollToSlide(index)}
                className="grid h-7 place-items-center px-1 focus-visible:outline-2 focus-visible:outline-[#f3d88e]"
              >
                <span className={`block h-1.5 rounded-full transition-all duration-300 ${active ? "w-6 bg-[#d8b766]" : "w-1.5 bg-white/25"}`} />
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
